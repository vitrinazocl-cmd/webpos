-- ============================================================================
-- WebPos AI — National Consumption Data Lake Analytics Engine
-- Engine: ClickHouse / BigQuery Analytical Star Schema
-- Purpose: Real-Time Consumer Telemetry & FMCG Market Intelligence
-- ============================================================================

-- Master Barcode Registry (Chile EAN-13 / GS1 Chile)
CREATE TABLE IF NOT EXISTS dim_barcodes (
    barcode VARCHAR(64) PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    brand_name VARCHAR(120) NOT NULL,
    manufacturer VARCHAR(150) NOT NULL, -- e.g. 'CCU Chile', 'Coca-Cola Andina', 'Nestlé Chile'
    category_l1 VARCHAR(100) NOT NULL,  -- 'Bebidas y Licores'
    category_l2 VARCHAR(100) NOT NULL,  -- 'Cervezas'
    category_l3 VARCHAR(100),           -- 'Cerveza Lager'
    net_weight_volume VARCHAR(50),      -- '473cc'
    package_type VARCHAR(50),           -- 'Lata', 'Botella Vidrio Retornable'
    is_sugar_free BOOLEAN DEFAULT FALSE,
    high_in_calories_stamp BOOLEAN DEFAULT FALSE, -- Sellos Ley 20.606
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Master Chilean Geographic Reference
CREATE TABLE IF NOT EXISTS dim_geo_chile (
    commune_code VARCHAR(10) PRIMARY KEY, -- Código Único Territorial (CUT)
    commune_name VARCHAR(100) NOT NULL,
    region_name VARCHAR(100) NOT NULL,
    macro_zone VARCHAR(50) NOT NULL,      -- 'Norte Grande', 'Centro', 'RM', 'Sur', 'Austral'
    socioeconomic_tier VARCHAR(20)        -- 'ABC1', 'C2', 'C3', 'D'
);

-- Real-Time Fact Scans (ClickHouse MergeTree Engine structure)
-- Partitioned by Month, Order by (region, commune, category, brand, scan_time)
CREATE TABLE IF NOT EXISTS fact_national_scans (
    scan_id UUID,
    scan_time TIMESTAMP NOT NULL,
    date_key DATE NOT NULL,
    hour_of_day SMALLINT NOT NULL,
    day_of_week SMALLINT NOT NULL,
    region_name VARCHAR(100) NOT NULL,
    commune_name VARCHAR(100) NOT NULL,
    business_type VARCHAR(50) NOT NULL, -- 'botilleria', 'minimarket', 'almacen'
    barcode VARCHAR(64) NOT NULL,
    brand_name VARCHAR(120) NOT NULL,
    category_l1 VARCHAR(100) NOT NULL,
    quantity_sold NUMERIC(10, 3) NOT NULL,
    unit_price_clp NUMERIC(10, 2) NOT NULL,
    subtotal_clp NUMERIC(12, 2) NOT NULL,
    basket_total_clp NUMERIC(12, 2) NOT NULL,
    basket_item_count SMALLINT NOT NULL
);

-- Real-Time Materialized Aggregation: Hourly Market Share Radar
CREATE TABLE IF NOT EXISTS agg_hourly_market_share (
    date_key DATE,
    region_name VARCHAR(100),
    category_l1 VARCHAR(100),
    brand_name VARCHAR(120),
    total_units_sold BIGINT,
    total_revenue_clp NUMERIC(16, 2),
    active_points_of_sale INT,
    average_unit_price_clp NUMERIC(10, 2),
    PRIMARY KEY (date_key, region_name, category_l1, brand_name)
);

-- Analytical View: Top Trending Emerging Products (7-Day Velocity Spike)
CREATE OR REPLACE VIEW view_emerging_products_velocity AS
SELECT 
    b.barcode,
    b.product_name,
    b.brand_name,
    b.category_l1,
    SUM(CASE WHEN f.scan_time >= NOW() - INTERVAL '7 DAYS' THEN f.quantity_sold ELSE 0 END) AS units_last_7d,
    SUM(CASE WHEN f.scan_time >= NOW() - INTERVAL '14 DAYS' AND f.scan_time < NOW() - INTERVAL '7 DAYS' THEN f.quantity_sold ELSE 0 END) AS units_prev_7d,
    ROUND(
        ((SUM(CASE WHEN f.scan_time >= NOW() - INTERVAL '7 DAYS' THEN f.quantity_sold ELSE 0 END) -
          SUM(CASE WHEN f.scan_time >= NOW() - INTERVAL '14 DAYS' AND f.scan_time < NOW() - INTERVAL '7 DAYS' THEN f.quantity_sold ELSE 0 END))::numeric /
         NULLIF(SUM(CASE WHEN f.scan_time >= NOW() - INTERVAL '14 DAYS' AND f.scan_time < NOW() - INTERVAL '7 DAYS' THEN f.quantity_sold ELSE 0 END), 0) * 100),
        2
    ) AS growth_percentage
FROM fact_national_scans f
JOIN dim_barcodes b ON f.barcode = b.barcode
GROUP BY b.barcode, b.product_name, b.brand_name, b.category_l1
HAVING SUM(CASE WHEN f.scan_time >= NOW() - INTERVAL '7 DAYS' THEN f.quantity_sold ELSE 0 END) > 50
ORDER BY growth_percentage DESC;
