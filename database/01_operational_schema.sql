-- ============================================================================
-- WebPos AI — Multi-Tenant Operational Schema (PostgreSQL 16+)
-- Security: Row-Level Security (RLS), Soft Delete, Transactional Outbox
-- Region: Chile / LatAm (CLP Currency, RUT support, SII DTE ready)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. TENANCY & PLATFORM ADMINISTRATION
-- ============================================================================

CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(64) UNIQUE NOT NULL,               -- e.g. 'botilleria-el-sol'
    business_name VARCHAR(255) NOT NULL,            -- Razón Social
    rut VARCHAR(20) NOT NULL UNIQUE,                -- Chilean Tax ID (e.g. 76.123.456-7)
    commercial_activity VARCHAR(255) NOT NULL,      -- Giro Comercial
    business_type VARCHAR(64) NOT NULL,             -- 'minimarket', 'botilleria', 'ferreteria', 'farmacia', etc.
    country VARCHAR(3) DEFAULT 'CHL',
    region VARCHAR(100) NOT NULL,                   -- e.g. 'Metropolitana de Santiago'
    commune VARCHAR(100) NOT NULL,                  -- e.g. 'Providencia'
    address TEXT NOT NULL,
    phone VARCHAR(30),
    email VARCHAR(255) NOT NULL,
    subscription_status VARCHAR(32) DEFAULT 'active', -- 'trial', 'active', 'suspended', 'past_due'
    monthly_fee_clp NUMERIC(12, 2) DEFAULT 20000.00,
    sii_environment VARCHAR(20) DEFAULT 'certification', -- 'certification' | 'production'
    sii_resolution_number VARCHAR(32),
    sii_resolution_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE TABLE roles (
    id VARCHAR(32) PRIMARY KEY, -- 'super_admin', 'dueno', 'administrador', 'cajero', 'bodega'
    name VARCHAR(64) NOT NULL,
    description TEXT
);

INSERT INTO roles (id, name, description) VALUES
('super_admin', 'Super Administrador', 'Control total de la infraestructura global WebPos AI'),
('dueno', 'Dueño de Empresa', 'Control total de su tenant, reportes financieros y configuración'),
('administrador', 'Administrador Local', 'Gestión operativa de sucursales, compras e inventario'),
('cajero', 'Cajero', 'Punto de venta, emisión de boletas y arqueo de caja'),
('bodega', 'Bodeguero / Logística', 'Control de stock, recepciones de compras y mermas');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    role_id VARCHAR(32) REFERENCES roles(id),
    rut VARCHAR(20) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Argon2id hash
    pin_code_hash VARCHAR(255),          -- 4-6 digit quick login for cashiers
    phone VARCHAR(30),
    is_active BOOLEAN DEFAULT TRUE,
    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(128),
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_users_tenant_role ON users(tenant_id, role_id);

-- ============================================================================
-- 2. CATALOG & INVENTORY MANAGEMENT
-- ============================================================================

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    parent_id UUID REFERENCES categories(id),
    global_category_code VARCHAR(64), -- Standard taxonomy for National Data Lake (e.g. 'BEVERAGES_ALCOHOLIC')
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    rut VARCHAR(20) NOT NULL,
    name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(150),
    email VARCHAR(255),
    phone VARCHAR(30),
    address TEXT,
    payment_terms_days INT DEFAULT 30,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id),
    supplier_id UUID REFERENCES suppliers(id),
    internal_code VARCHAR(64) NOT NULL,
    sku VARCHAR(64) NOT NULL,
    barcode VARCHAR(64),                -- EAN-13, UPC-A, Code128
    name VARCHAR(255) NOT NULL,
    description TEXT,
    brand VARCHAR(120),
    unit_of_measure VARCHAR(20) DEFAULT 'UN', -- 'UN', 'KG', 'LT', 'PACK'
    cost_price_clp NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    selling_price_clp NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    iva_rate NUMERIC(5, 4) DEFAULT 0.1900, -- 19% Chilean standard IVA
    ila_rate NUMERIC(5, 4) DEFAULT 0.0000, -- Impuesto Adicional (Licores, Bebidas Azucaradas)
    stock_current NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    stock_minimum NUMERIC(12, 3) NOT NULL DEFAULT 5.000,
    stock_maximum NUMERIC(12, 3),
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,
    CONSTRAINT uk_tenant_sku UNIQUE (tenant_id, sku),
    CONSTRAINT uk_tenant_barcode UNIQUE (tenant_id, barcode)
);

CREATE INDEX idx_products_tenant_barcode ON products(tenant_id, barcode);
CREATE INDEX idx_products_tenant_name ON products(tenant_id, name);

-- ============================================================================
-- 3. CUSTOMER CRM (RFM TIERING)
-- ============================================================================

CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    rut VARCHAR(20),
    first_name VARCHAR(120) NOT NULL,
    last_name VARCHAR(120),
    email VARCHAR(255),
    phone VARCHAR(30),
    address TEXT,
    rfm_segment VARCHAR(32) DEFAULT 'ocasional', -- 'vip', 'frecuente', 'ocasional', 'inactivo'
    total_spent_clp NUMERIC(14, 2) DEFAULT 0.00,
    total_orders_count INT DEFAULT 0,
    last_purchase_at TIMESTAMPTZ,
    credit_limit_clp NUMERIC(12, 2) DEFAULT 0.00,
    current_debt_clp NUMERIC(12, 2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_customers_tenant_rut ON customers(tenant_id, rut);

-- ============================================================================
-- 4. SALES, CHECKOUT & PAYMENTS (ACID POS CORE)
-- ============================================================================

CREATE TABLE sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id),       -- Cashier
    customer_id UUID REFERENCES customers(id),
    sale_number BIGSERIAL,
    dte_type VARCHAR(16) NOT NULL DEFAULT 'boleta_electronica', -- 'boleta_electronica' (39), 'boleta_exenta' (41), 'factura' (33), 'nota_credito' (61)
    sii_folio BIGINT,
    subtotal_neto_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    total_iva_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    total_ila_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    discount_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    total_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    total_cost_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    profit_margin_clp NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(32) DEFAULT 'completed',           -- 'completed', 'cancelled', 'refunded'
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_sales_tenant_date ON sales(tenant_id, created_at DESC);

CREATE TABLE sale_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_id UUID NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id),
    sku VARCHAR(64) NOT NULL,
    barcode VARCHAR(64),
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(120),
    quantity NUMERIC(10, 3) NOT NULL,
    unit_cost_clp NUMERIC(12, 2) NOT NULL,
    unit_price_clp NUMERIC(12, 2) NOT NULL,
    subtotal_clp NUMERIC(14, 2) NOT NULL,
    discount_clp NUMERIC(12, 2) DEFAULT 0.00,
    total_clp NUMERIC(14, 2) NOT NULL
);

CREATE INDEX idx_sale_items_product ON sale_items(product_id);

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_id UUID NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    payment_method VARCHAR(32) NOT NULL, -- 'efectivo', 'debito', 'credito', 'transferencia', 'credito_tienda'
    amount_clp NUMERIC(14, 2) NOT NULL,
    tendered_amount_clp NUMERIC(14, 2), -- For cash change calculation
    change_amount_clp NUMERIC(14, 2) DEFAULT 0.00,
    auth_code VARCHAR(64),               -- POS terminal authorization
    card_last_digits VARCHAR(4),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 5. CHILEAN TAX SERVICE (SII DTE ELECTRONIC BILLING)
-- ============================================================================

CREATE TABLE dte_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    sale_id UUID REFERENCES sales(id),
    tipo_dte INT NOT NULL,               -- 39: Boleta, 33: Factura, 61: Nota Crédito
    folio BIGINT NOT NULL,
    rut_emisor VARCHAR(20) NOT NULL,
    rut_receptor VARCHAR(20) NOT NULL,
    monto_total BIGINT NOT NULL,
    xml_ted TEXT NOT NULL,               -- Timbre Electrónico DTE
    barcode_pdf417_data TEXT NOT NULL,   -- Base64 2D Barcode for thermal printing
    sii_track_id VARCHAR(64),
    sii_status VARCHAR(32) DEFAULT 'sent', -- 'draft', 'signed', 'sent', 'accepted', 'rejected'
    sii_response_detail TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 6. TRANSACTIONAL OUTBOX FOR REAL-TIME DATA LAKE (DE-IDENTIFIED)
-- ============================================================================

CREATE TABLE outbox_lake_events (
    id BIGSERIAL PRIMARY KEY,
    event_uuid UUID DEFAULT gen_random_uuid(),
    aggregate_type VARCHAR(64) NOT NULL, -- 'SALE_COMPLETED', 'STOCK_LOW'
    aggregate_id VARCHAR(64) NOT NULL,
    event_timestamp TIMESTAMPTZ DEFAULT NOW(),
    -- Anonymized payload containing NO PII, only market intelligence
    payload JSONB NOT NULL,
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMPTZ
);

CREATE INDEX idx_outbox_unpublished ON outbox_lake_events(id) WHERE is_published = FALSE;

-- ============================================================================
-- 7. POSTGRESQL ROW-LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE dte_documents ENABLE ROW LEVEL SECURITY;

-- Dynamic Tenant Isolation Policy
CREATE POLICY tenant_isolation_products ON products
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::UUID);

CREATE POLICY tenant_isolation_sales ON sales
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::UUID);

CREATE POLICY tenant_isolation_customers ON customers
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::UUID);

CREATE POLICY tenant_isolation_categories ON categories
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::UUID);

CREATE POLICY tenant_isolation_suppliers ON suppliers
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::UUID);

CREATE POLICY tenant_isolation_dte ON dte_documents
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::UUID);
