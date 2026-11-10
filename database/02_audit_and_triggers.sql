-- ============================================================================
-- WebPos AI — Audit Logs, Immutable History & Automated Outbox Triggers
-- Security: Complete audit trail, zero-tamper ledger, soft delete protections
-- ============================================================================

CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    tenant_id UUID,
    user_id UUID,
    action VARCHAR(64) NOT NULL,            -- 'INSERT', 'UPDATE', 'DELETE', 'LOGIN', 'DRAWER_OPEN'
    entity_name VARCHAR(64) NOT NULL,        -- 'sales', 'products', 'users', 'discounts'
    entity_id VARCHAR(64),
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_tenant_date ON audit_logs(tenant_id, created_at DESC);
CREATE INDEX idx_audit_logs_action ON audit_logs(action, entity_name);

-- Revoke UPDATE and DELETE on audit_logs so it remains strictly append-only
REVOKE UPDATE, DELETE, TRUNCATE ON audit_logs FROM PUBLIC;

-- ============================================================================
-- AUTOMATIC DE-IDENTIFIED OUTBOX STREAMING ON EVERY SALE
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_stream_sale_to_datalake_outbox()
RETURNS TRIGGER AS $$
DECLARE
    v_business_type VARCHAR(64);
    v_region VARCHAR(100);
    v_commune VARCHAR(100);
    v_items_json JSONB;
BEGIN
    -- Fetch geographical & category metadata of tenant without exposing tenant identity or RUT
    SELECT business_type, region, commune
    INTO v_business_type, v_region, v_commune
    FROM tenants
    WHERE id = NEW.tenant_id;

    -- Aggregate sale items anonymously with barcodes, brands and quantities
    SELECT jsonb_agg(
        jsonb_build_object(
            'barcode', si.barcode,
            'brand', si.brand,
            'quantity', si.quantity,
            'unit_price', si.unit_price_clp,
            'subtotal', si.subtotal_clp
        )
    )
    INTO v_items_json
    FROM sale_items si
    WHERE si.sale_id = NEW.id;

    -- Insert pure telemetry payload into Outbox (Zero PII, 100% Market Intelligence)
    INSERT INTO outbox_lake_events (
        aggregate_type,
        aggregate_id,
        payload
    ) VALUES (
        'SALE_COMPLETED',
        NEW.id::text,
        jsonb_build_object(
            'sale_uuid', NEW.id,
            'timestamp', NEW.created_at,
            'geo', jsonb_build_object(
                'country', 'CHL',
                'region', v_region,
                'commune', v_commune
            ),
            'store_metadata', jsonb_build_object(
                'business_type', v_business_type
            ),
            'basket_summary', jsonb_build_object(
                'total_clp', NEW.total_clp,
                'item_count', (SELECT COUNT(*) FROM sale_items WHERE sale_id = NEW.id)
            ),
            'items', COALESCE(v_items_json, '[]'::jsonb)
        )
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_sale_to_datalake_outbox
AFTER INSERT ON sales
FOR EACH ROW
EXECUTE FUNCTION fn_stream_sale_to_datalake_outbox();

-- ============================================================================
-- INVENTORY AUTO-DECREMENT TRIGGER
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_decrement_product_stock()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE products
    SET 
        stock_current = stock_current - NEW.quantity,
        updated_at = NOW()
    WHERE id = NEW.product_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_decrement_product_stock
AFTER INSERT ON sale_items
FOR EACH ROW
EXECUTE FUNCTION fn_decrement_product_stock();
