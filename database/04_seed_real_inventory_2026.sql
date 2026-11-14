-- ============================================================================
-- WebPos AI — Seed Data: Inventario Real 2026 (277 Productos Centralizados)
-- Negocio: Botillería, Minimarket & Distribuidora Retail Chile
-- ============================================================================

-- 0. Ensure Default Tenant & Admin User exist
INSERT INTO tenants (id, code, business_name, rut, commercial_activity, business_type, region, commune, address, phone, email, sii_resolution_number)
VALUES ('11111111-1111-1111-1111-111111111111', 'botilleria-el-trebol', 'Botillería El Trébol', '76.192.834-5', 'Venta de Bebidas, Licores y Abarrotes', 'botilleria', 'Metropolitana de Santiago', 'Providencia', 'Av. Providencia 1824, Santiago', '+56 9 8978 4973', 'webprochile460@gmail.com', '80')
ON CONFLICT (id) DO NOTHING;

INSERT INTO users (id, tenant_id, role_id, rut, first_name, last_name, email, password_hash, is_active)
VALUES ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'dueno', '15.234.567-8', 'Administrador', 'El Trébol', 'webprochile460@gmail.com', 'scrypt_placeholder_hash', TRUE)
ON CONFLICT (id) DO NOTHING;

-- 1. Insert Master Suppliers
INSERT INTO suppliers (id, tenant_id, rut, name, contact_name, email, phone)
VALUES 
  ('33333333-0001-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', '96.504.000-8', 'CCU Chile S.A.', 'Ejecutivo Distribución CCU', 'pedidos@ccu.cl', '+56 2 2427 3000'),
  ('33333333-0002-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', '91.144.000-8', 'Coca-Cola Andina / Embonor', 'Mesa de Ayuda Retail', 'atencion@koandina.com', '+56 2 2489 7000'),
  ('33333333-0003-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', '76.840.120-K', 'Distribuidora Score & Energéticas SpA', 'Ventas Mayoristas', 'contacto@scoreenergy.cl', '+56 9 8412 9901'),
  ('33333333-0004-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', '77.340.550-2', 'Distribuidora Licores Chile', 'Despacho Central', 'licores@distribuidora.cl', '+56 2 2781 4000')
ON CONFLICT DO NOTHING;

-- 2. Insert Master Categories
INSERT INTO categories (id, tenant_id, name, global_category_code)
VALUES
  ('44444444-0001-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Gaseosas & Refrescos', 'BEVERAGES_CARBONATED'),
  ('44444444-0002-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Bebidas Energéticas', 'BEVERAGES_ENERGY'),
  ('44444444-0003-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Aguas & Minerales', 'BEVERAGES_WATER'),
  ('44444444-0004-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', 'Licores y Destilados', 'ALCOHOL_SPIRITS'),
  ('44444444-0005-0000-0000-000000000005', '11111111-1111-1111-1111-111111111111', 'Abarrotes y Alimentos', 'GROCERY_FOOD')
ON CONFLICT DO NOTHING;

-- 3. Insert All 277 Real Products (PostgreSQL RLS-ready)
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG16-01', 'CATUNSG16-01', '7800000010015', 'CACHANTUN 1.6 LT DESECHABLE CON GAS', 'Cachantún', 3754, 5520, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG16-02', 'CATUNSG16-02', '7800000010022', 'CACHANTUN 1.6 LT DESECHABLE SIN GAS', 'Cachantún', 3754, 5520, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG16-03', 'CATUNSG16-03', '7800000010039', 'CACHANTUN 1.6 LT DESECHABLE STRONG GAS', 'Licores', 3754, 5520, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG16-04', 'CATUNSG16-04', '7800000010046', 'CACHANTUN 1.6 LT DESECHABLE LIGTH GAS', 'Cachantún', 3754, 5520, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG25-01', 'CATUNSG25-01', '7800000010053', 'CACHANTUN 2.5LT DESECHABLE CON GAS', 'Cachantún', 4447, 6540, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG25-02', 'CATUNSG25-02', '7800000010060', 'CACHANTUN 2.5LT DESECHABLE SIN GAS', 'Cachantún', 4447, 6540, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG5-01', 'CATUNSG5-01', '7800000010077', 'CACHANTUN 500ML CON GAS', 'Cachantún', 2720, 4000, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG5-02', 'CATUNSG5-02', '7800000010084', 'CACHANTUN 500ML SIN GAS', 'Cachantún', 2720, 4000, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG5-03', 'CATUNSG5-03', '7800000010091', 'CACHANTUN 500ML STRONG GAS', 'Licores', 2720, 4000, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CATUNSG5-04', 'CATUNSG5-04', '7800000010107', 'CACHANTUN 500ML LIGTH GAS', 'Cachantún', 2720, 4000, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-01', 'CCU600-01', '7800000010114', 'CCU 600ML DESECHABLE PEPSI', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-02', 'CCU600-02', '7800000010121', 'CCU 600ML DESECHABLE PESI ZERO', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-03', 'CCU600-03', '7800000010138', 'CCU 600ML DESECHABLE KEM', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-04', 'CCU600-04', '7800000010145', 'CCU 600ML DESECHABLE BILZ', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-05', 'CCU600-05', '7800000010152', 'CCU 600ML DESECHABLE LIMON SODA', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-06', 'CCU600-06', '7800000010169', 'CCU 600ML DESECHABLE GINGER', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-07', 'CCU600-07', '7800000010176', 'CCU 600ML DESECHABLE CRUSH', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU600-08', 'CCU600-08', '7800000010183', 'CCU 600ML DESECHABLE PAP', 'CCU', 6936, 10200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'EXPRB-01', 'EXPRB-01', '7800000010190', 'EXPRESS CCU PEPSI', 'CCU', 7616, 11200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'EXPRB-02', 'EXPRB-02', '7800000010206', 'EXPRESS CCU PESI ZERO', 'CCU', 7616, 11200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'EXPRB-03', 'EXPRB-03', '7800000010213', 'EXPRESS CCU KEM', 'CCU', 7616, 11200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'EXPRB-04', 'EXPRB-04', '7800000010220', 'EXPRESS CCU BILZ', 'CCU', 7616, 11200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'EXPRB-05', 'EXPRB-05', '7800000010237', 'EXPRESS CCU LIMON SODA', 'CCU', 7616, 11200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'EXPRB-06', 'EXPRB-06', '7800000010244', 'EXPRESS CCU PAP', 'CCU', 7616, 11200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'GATO1A-01', 'GATO1A-01', '7800000010251', 'GATORADE 1LT DESECHABLE AZUL', 'CCU', 4937, 7260, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'GATO1A-02', 'GATO1A-02', '7800000010268', 'GATORADE 1LT DESECHABLE ROJO', 'CCU', 4937, 7260, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'GATO1A-03', 'GATO1A-03', '7800000010275', 'GATORADE 1LT DESECHABLE NARANJA', 'CCU', 4937, 7260, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'GATO750-01', 'GATO750-01', '7800000010282', 'GATORADE 750ML AZUL', 'CCU', 3590, 5280, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'GATO750-02', 'GATO750-02', '7800000010299', 'GATORADE 750ML ROJO', 'CCU', 3590, 5280, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'GATO750-03', 'GATO750-03', '7800000010305', 'GATORADE 750ML NARANJA', 'CCU', 3590, 5280, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L125-01', 'L125-01', '7800000010312', 'CCU 1.25LT RETORNABLE ´PAP', 'CCU', 8833, 12990, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L125-02', 'L125-02', '7800000010329', 'CCU 1.25LT RETORNABLE BILZ', 'CCU', 8833, 12990, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L125-03', 'L125-03', '7800000010336', 'CCU 1.25LT RETORNABLE KEM', 'CCU', 8833, 12990, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L125-04', 'L125-04', '7800000010343', 'CCU 1.25LT RETORNABLE LIMON', 'CCU', 8833, 12990, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L125-05', 'L125-05', '7800000010350', 'CCU 1.25LT RETORNABLE PEPSI', 'CCU', 8833, 12990, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L125-06', 'L125-06', '7800000010367', 'CCU 1.25LT RETORNABLE PEPSI ZERO', 'CCU', 8833, 12990, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L2-01', 'L2-01', '7800000010374', 'CCU 2LT RETORNABLE ´PAP', 'CCU', 9211, 13545, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L2-02', 'L2-02', '7800000010381', 'CCU 2LT RETORNABLE BILZ', 'CCU', 9211, 13545, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L2-03', 'L2-03', '7800000010398', 'CCU 2LT RETORNABLE KEM', 'CCU', 9211, 13545, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L2-04', 'L2-04', '7800000010404', 'CCU 2LT RETORNABLE LIMON', 'CCU', 9211, 13545, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L2-05', 'L2-05', '7800000010411', 'CCU 2LT RETORNABLE PEPSI', 'CCU', 9211, 13545, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L2-06', 'L2-06', '7800000010428', 'CCU 2LT RETORNABLE PEPSI ZERO', 'CCU', 9211, 13545, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-01', 'L25-01', '7800000010435', 'CCU 2.5 LT RETORNABLE ´PAP', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-02', 'L25-02', '7800000010442', 'CCU 2.5 LT RETORNABLE BILZ', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-03', 'L25-03', '7800000010459', 'CCU 2.5 LT RETORNABLE KEM', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-04', 'L25-04', '7800000010466', 'CCU 2.5 LT RETORNABLE LIMON', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-05', 'L25-05', '7800000010473', 'CCU 2.5 LT RETORNABLE PEPSI', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-06', 'L25-06', '7800000010480', 'CCU 2.5 LT RETORNABLE PEPSI ZERO', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-07', 'L25-07', '7800000010497', 'CCU 2.5 LT RETORNABLE GINGER', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L25-08', 'L25-08', '7800000010503', 'CCU 2.5 LT RETORNABLE CRUSH', 'CCU', 6459, 9498, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-01', 'L3-01', '7800000010510', 'CCU 3LT DESECHABLE ´PAP', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-02', 'L3-02', '7800000010527', 'CCU 3LT DESECHABLE BILZ', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-03', 'L3-03', '7800000010534', 'CCU 3LT DESECHABLE KEM', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-04', 'L3-04', '7800000010541', 'CCU 3LT DESECHABLE LIMON', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-05', 'L3-05', '7800000010558', 'CCU 3LT DESECHABLE PEPSI', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-06', 'L3-06', '7800000010565', 'CCU 3LT DESECHABLE PEPSI ZERO', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-07', 'L3-07', '7800000010572', 'CCU 3LT DESECHABLE GINGER', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-08', 'L3-08', '7800000010589', 'CCU 3LT DESECHABLE CRUSH', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'L3-09', 'L3-09', '7800000010596', 'CCU 3LT DESECHABLE SEVEN UP', 'CCU', 8214, 12080, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-01', 'LATAK6-01', '7800000010602', 'LATA CCU X 6 UNIDAD. ´PAP', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-02', 'LATAK6-02', '7800000010619', 'LATA CCU X 6 UNIDAD. BILZ', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-03', 'LATAK6-03', '7800000010626', 'LATA CCU X 6 UNIDAD. KEM', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-04', 'LATAK6-04', '7800000010633', 'LATA CCU X 6 UNIDAD. LIMON', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-05', 'LATAK6-05', '7800000010640', 'LATA CCU X 6 UNIDAD. PEPSI', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-06', 'LATAK6-06', '7800000010657', 'LATA CCU X 6 UNIDAD. PEPSI ZERO', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-07', 'LATAK6-07', '7800000010664', 'LATA CCU X 6 UNIDAD. GINGER', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-08', 'LATAK6-08', '7800000010671', 'LATA CCU X 6 UNIDAD. CRUSH', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-09', 'LATAK6-09', '7800000010688', 'LATA CCU X 6 UNIDAD. SEVEN UP', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAK6-10', 'LATAK6-10', '7800000010695', 'LATA CCU X 6 UNIDAD. KEM EXTREME', 'CCU', 2570, 3780, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIPT15-01', 'LIPT15-01', '7800000010701', 'TE LIPTON 1.5 LT DESECHABLE LIMON', 'CCU', 7838, 11526, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIPT15-02', 'LIPT15-02', '7800000010718', 'TE LIPTON 1.5 LT DESECHABLE DURAZNO', 'CCU', 7838, 11526, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIPT15-03', 'LIPT15-03', '7800000010725', 'TE LIPTON 1.5 LT DESECHABLE FRAMBUESA', 'CCU', 7838, 11526, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIPT15-04', 'LIPT15-04', '7800000010732', 'TE LIPTON 1.5 LT DESECHABLE TE VERDE MANGO', 'CCU', 7838, 11526, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIPT15-05', 'LIPT15-05', '7800000010749', 'TE LIPTON 1.5 LT DESECHABLE TE VERDE LIMON', 'CCU', 7838, 11526, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-01', 'MASC-01', '7800000010756', 'AGUA MAS 600ML X12 UNID UVA SIN GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-02', 'MASC-02', '7800000010763', 'AGUA MAS 600ML X12 UNID MANZANASIN GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-03', 'MASC-03', '7800000010770', 'AGUA MAS 600ML X12 UNID PERA SIN GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-04', 'MASC-04', '7800000010787', 'AGUA MAS 600ML X12 UNID GRANADA SIN GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-05', 'MASC-05', '7800000010794', 'AGUA MAS 600ML X12 UNID MANGO MARACUYA SIN GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-06', 'MASC-06', '7800000010800', 'AGUA MAS 600ML X12 UNID CITRUS CON GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-07', 'MASC-07', '7800000010817', 'AGUA MAS 600ML X12 UNID FRUTOS DEL BOSUQE CON GAS', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASC-08', 'MASC-08', '7800000010824', 'AGUA MAS 600ML X12 UNID LIMONADA FRAMBUESA', 'Cachantún', 7151, 10516, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-01', 'MASP-01', '7800000010831', 'CACHANTUN MAS 1.6 LT DESECHABLE UVA SIN GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-02', 'MASP-02', '7800000010848', 'CACHANTUN MAS 1.6 LT DESECHABLE MANZANASIN GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-03', 'MASP-03', '7800000010855', 'CACHANTUN MAS 1.6 LT DESECHABLE PERA SIN GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-04', 'MASP-04', '7800000010862', 'CACHANTUN MAS 1.6 LT DESECHABLE GRANADA SIN GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-05', 'MASP-05', '7800000010879', 'CACHANTUN MAS 1.6 LT DESECHABLE MANGO MARACUYA SIN GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-06', 'MASP-06', '7800000010886', 'CACHANTUN MAS 1.6 LT DESECHABLE CITRUS CON GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-07', 'MASP-07', '7800000010893', 'CACHANTUN MAS 1.6 LT DESECHABLE FRUTOS DEL BOSUQE CON GAS', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MASP-08', 'MASP-08', '7800000010909', 'CACHANTUN MAS 1.6 LT DESECHABLE LIMONADA FRAMBUESA', 'Cachantún', 5114, 7521, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'RB250-01', 'RB250-01', '7800000010916', 'REDBULL 250ML x12 unid ORIGINAL', 'CCU', 10336, 15200, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'RB355-01', 'RB355-01', '7800000010923', 'RED BULL 355CC X 12 UNIDADES ORIGINAL', 'Score Energy', 14117, 20760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'RB473-01', 'RB473-01', '7800000010930', 'RED BULL 473CC X 12 UNIDADES ORIGINAL', 'Score Energy', 17626, 25920, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'RSTAR-01', 'RSTAR-01', '7800000010947', 'ROCKSTAR 500 ML ORIGINAL', 'CCU', 7589, 11160, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'RSTAR-02', 'RSTAR-02', '7800000010954', 'ROCKSTAR 500 ML MANGO POWER', 'CCU', 7589, 11160, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'RSTAR-03', 'RSTAR-03', '7800000010961', 'ROCKSTAR 500 ML SANDIA PUNSH', 'CCU', 7589, 11160, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-01', 'WATTSD-01', '7800000010978', 'WATTS 1.5LT DESECHABLE DURAZNO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-02', 'WATTSD-02', '7800000010985', 'WATTS 1.5LT DESECHABLE NARANJA', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-03', 'WATTSD-03', '7800000010992', 'WATTS 1.5LT DESECHABLE PIÑA', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-04', 'WATTSD-04', '7800000011005', 'WATTS 1.5LT DESECHABLE DURAZNO CERO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-05', 'WATTSD-05', '7800000011012', 'WATTS 1.5LT DESECHABLE NARANJA ZERO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-06', 'WATTSD-06', '7800000011029', 'WATTS 1.5LT DESECHABLE PIÑA ZERO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-07', 'WATTSD-07', '7800000011036', 'WATTS 1.5LT DESECHABLE TUTIFRUTILLA ORIGINAL', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-08', 'WATTSD-08', '7800000011043', 'WATTS 1.5LT DESECHABLE TUTIFRUTILLA ZERO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-09', 'WATTSD-09', '7800000011050', 'WATTS 1.5LT DESECHABLE NARANJA MANZANA', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-10', 'WATTSD-10', '7800000011067', 'WATTS 1.5LT DESECHABLE MANGO ZERO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-11', 'WATTSD-11', '7800000011074', 'WATTS 1.5LT DESECHABLE MARACUYA ZERO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-12', 'WATTSD-12', '7800000011081', 'WATTS 1.5LT DESECHABLE NARANJA PLATANO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-13', 'WATTSD-13', '7800000011098', 'WATTS 1.5LT DESECHABLE TUTIKIWI', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-14', 'WATTSD-14', '7800000011104', 'WATTS 1.5LT DESECHABLE TUTIARANDANO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-15', 'WATTSD-15', '7800000011111', 'WATTS 1.5LT DESECHABLE DAMASCO', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WATTSD-16', 'WATTSD-16', '7800000011128', 'WATTS 1.5LT DESECHABLE MANZANA', 'CCU', 6202, 9120, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WB300-01', 'WB300-01', '7800000011135', 'WATTS BOCA ANCHA 300 ML X 24 DURAZNO', 'CCU', 13546, 19920, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WB300-02', 'WB300-02', '7800000011142', 'WATTS BOCA ANCHA 300 ML X 24 NARANJA', 'CCU', 13546, 19920, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WB300-03', 'WB300-03', '7800000011159', 'WATTS BOCA ANCHA 300 ML X 24 PIÑA', 'CCU', 13546, 19920, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'WB300-04', 'WB300-04', '7800000011166', 'WATTS BOCA ANCHA 300 ML X 24 TUTIFRUTILLA', 'CCU', 13546, 19920, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND125-01', 'AND125-01', '7800000011173', 'COCA COLA 125 RETORNABLE COCA COLA', 'Coca-Cola', 6970, 10250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND125-02', 'AND125-02', '7800000011180', 'COCA COLA 125 RETORNABLE COCA COLA ZERO', 'Coca-Cola', 6970, 10250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND125-03', 'AND125-03', '7800000011197', 'COCA COLA 125 RETORNABLE FANTA', 'Coca-Cola', 6970, 10250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND125-04', 'AND125-04', '7800000011203', 'COCA COLA 125 RETORNABLE SPRITE', 'Coca-Cola', 6970, 10250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND125-05', 'AND125-05', '7800000011210', 'COCA COLA 125 RETORNABLE INCA COLA', 'Coca-Cola', 6970, 10250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND15DES-01', 'AND15DES-01', '7800000011227', 'ANDINA 1.5LT DESECHABLE COCA COLA', 'Coca-Cola', 6724, 9888, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND15DES-02', 'AND15DES-02', '7800000011234', 'ANDINA 1.5LT DESECHABLE COCA COLA ZERO', 'Coca-Cola', 6724, 9888, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND15DES-03', 'AND15DES-03', '7800000011241', 'ANDINA 1.5LT DESECHABLE FANTA', 'Coca-Cola', 6724, 9888, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND15DES-04', 'AND15DES-04', '7800000011258', 'ANDINA 1.5LT DESECHABLE SPRITE', 'Coca-Cola', 6724, 9888, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND15DES-05', 'AND15DES-05', '7800000011265', 'ANDINA 1.5LT DESECHABLE INCA COLA', 'Coca-Cola', 6724, 9888, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND2-01', 'AND2-01', '7800000011272', 'ANDINA 2LT RETORNABLE COCA COLA', 'Coca-Cola', 8078, 11880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND2-02', 'AND2-02', '7800000011289', 'ANDINA 2LT RETORNABLE COCA COLA ZERO', 'Coca-Cola', 8078, 11880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND2-03', 'AND2-03', '7800000011296', 'ANDINA 2LT RETORNABLE FANTA', 'Coca-Cola', 8078, 11880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND2-04', 'AND2-04', '7800000011302', 'ANDINA 2LT RETORNABLE SPRITE', 'Coca-Cola', 8078, 11880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND2-05', 'AND2-05', '7800000011319', 'ANDINA 2LT RETORNABLE INCA COLA', 'Coca-Cola', 8078, 11880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND2-06', 'AND2-06', '7800000011326', 'ANDINA 2LT RETORNABLE SPRITE ZERO', 'Coca-Cola', 8078, 11880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3-01', 'AND3-01', '7800000011333', 'ANDINA 3LT RETORNABLE COCA COLA', 'Coca-Cola', 8597, 12642, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3-02', 'AND3-02', '7800000011340', 'ANDINA 3LT RETORNABLE COCA COLA ZERO', 'Coca-Cola', 8597, 12642, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3-03', 'AND3-03', '7800000011357', 'ANDINA 3LT RETORNABLE FANTA', 'Coca-Cola', 8597, 12642, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3-04', 'AND3-04', '7800000011364', 'ANDINA 3LT RETORNABLE SPRITE', 'Coca-Cola', 8597, 12642, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3DES-01', 'AND3DES-01', '7800000011371', 'ANDINA 3LT DESECHABLE COCA COLA', 'Coca-Cola', 10098, 14850, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3DES-02', 'AND3DES-02', '7800000011388', 'ANDINA 3LT DESECHABLE COCA COLA ZERO', 'Coca-Cola', 10098, 14850, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3DES-03', 'AND3DES-03', '7800000011395', 'ANDINA 3LT DESECHABLE FANTA', 'Coca-Cola', 10098, 14850, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3DES-04', 'AND3DES-04', '7800000011401', 'ANDINA 3LT DESECHABLE SPRITE', 'Coca-Cola', 10098, 14850, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND3DES-05', 'AND3DES-05', '7800000011418', 'ANDINA 3LT DESECHABLE INCA COLA', 'Coca-Cola', 10098, 14850, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND400-01', 'AND400-01', '7800000011425', 'ANDINA DEL VALLE 400ML DURAZNO', 'Coca-Cola', 3427, 5040, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND400-02', 'AND400-02', '7800000011432', 'ANDINA DEL VALLE 400ML NARANJA', 'Coca-Cola', 3427, 5040, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND400-03', 'AND400-03', '7800000011449', 'ANDINA DEL VALLE 400ML PIÑA', 'Coca-Cola', 3427, 5040, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND400-04', 'AND400-04', '7800000011456', 'ANDINA DEL VALLE 400ML TUTIFRUTILLA', 'Coca-Cola', 3427, 5040, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND591-01', 'AND591-01', '7800000011463', 'ANDINA 591ML DESECHABLE COCA COLA', 'Coca-Cola', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND591-02', 'AND591-02', '7800000011470', 'ANDINA 591ML DESECHABLE COCA COLA ZERO', 'Coca-Cola', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND591-03', 'AND591-03', '7800000011487', 'ANDINA 591ML DESECHABLE FANTA', 'Coca-Cola', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'AND591-04', 'AND591-04', '7800000011494', 'ANDINA 591ML DESECHABLE SPRITE', 'Coca-Cola', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ANDVA15-01', 'ANDVA15-01', '7800000011500', 'ANDINA DEL VALLE DESECHABLE 1.5 DURAZNO', 'Coca-Cola', 4447, 6540, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ANDVA15-02', 'ANDVA15-02', '7800000011517', 'ANDINA DEL VALLE DESECHABLE 1.5 TUTIFRUTILLA', 'Coca-Cola', 4447, 6540, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ANDVA15-03', 'ANDVA15-03', '7800000011524', 'ANDINA DEL VALLE DESECHABLE 1.5 NARANJA', 'Coca-Cola', 4447, 6540, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ANDVA15-04', 'ANDVA15-04', '7800000011531', 'ANDINA DEL VALLE DESECHABLE 1.5 PIÑA', 'Coca-Cola', 4447, 6540, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ANDVA15-05', 'ANDVA15-05', '7800000011548', 'ANDINA DEL VALLE DESECHABLE 1.5 DAMASCO', 'Coca-Cola', 4447, 6540, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BEN5-01', 'BEN5-01', '7800000011555', 'BENECDITINO 500ML CON GAS', 'Coca-Cola', 3182, 4680, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BEN5-02', 'BEN5-02', '7800000011562', 'BENECDITINO 500ML SIN GAS', 'Coca-Cola', 3182, 4680, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BEN3-01', 'BEN3-01', '7800000011579', 'BENECDITINO 3LT CON GAS', 'Coca-Cola', 4692, 6900, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BEN3-02', 'BEN3-02', '7800000011586', 'BENECDITINO 3LT SIN GAS', 'Coca-Cola', 4692, 6900, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BOMB200-01', 'BOMB200-01', '7800000011593', 'BOMBILLIN 200CC X24 DURAZNO', 'Coca-Cola', 4406, 6480, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BOMB200-02', 'BOMB200-02', '7800000011609', 'BOMBILLIN 200CC X24 PIÑA', 'Coca-Cola', 4406, 6480, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BOMB200-03', 'BOMB200-03', '7800000011616', 'BOMBILLIN 200CC X24 NARANJA', 'Coca-Cola', 4406, 6480, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BOMB200-04', 'BOMB200-04', '7800000011623', 'BOMBILLIN 200CC X24 MULTIFRUTILLA', 'Coca-Cola', 4406, 6480, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'BOMB200-05', 'BOMB200-05', '7800000011630', 'BOMBILLIN 200CC X24 MANZANA', 'Coca-Cola', 4406, 6480, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JAL-01', 'JAL-01', '7800000011647', 'JUGO ANDINA 340ML X 6UNID DURAZNO', 'Coca-Cola', 2652, 3900, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JAL-02', 'JAL-02', '7800000011654', 'JUGO ANDINA 340ML X 6UNID PERA', 'Coca-Cola', 2652, 3900, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAC-01', 'LATAC-01', '7800000011661', 'ANDINA LATA 350ML 6 UNID. COCA COLA', 'Coca-Cola', 3011, 4428, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAC-02', 'LATAC-02', '7800000011678', 'ANDINA LATA 350ML 6 UNID. COCA COLA ZERO', 'Coca-Cola', 3011, 4428, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAC-03', 'LATAC-03', '7800000011685', 'ANDINA LATA 350ML 6 UNID. FANTA', 'Coca-Cola', 3011, 4428, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAC-04', 'LATAC-04', '7800000011692', 'ANDINA LATA 350ML 6 UNID. SPRITE', 'Coca-Cola', 3011, 4428, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LATAC-05', 'LATAC-05', '7800000011708', 'ANDINA LATA 350ML 6 UNID. INCA COLA', 'Coca-Cola', 3011, 4428, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MINIC-01', 'MINIC-01', '7800000011715', 'LATA MINI 200ML 6 UNIDAD COCA COLA', 'Coca-Cola', 2264, 3330, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MINIC-02', 'MINIC-02', '7800000011722', 'LATA MINI 200ML 6 UNIDAD COCA COLA ZERO', 'Coca-Cola', 2264, 3330, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MINIC-03', 'MINIC-03', '7800000011739', 'LATA MINI 200ML 6 UNIDAD FANTA', 'Coca-Cola', 2264, 3330, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MINIC-04', 'MINIC-04', '7800000011746', 'LATA MINI 200ML 6 UNIDAD SPRITE', 'Coca-Cola', 2264, 3330, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-01', 'MONSO6-01', '7800000011753', 'MONSTER 473ML X6 UNID. MANGO LOCO', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-02', 'MONSO6-02', '7800000011760', 'MONSTER 473ML X6 UNID. PIPERLINE PUNSH', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-03', 'MONSO6-03', '7800000011777', 'MONSTER 473ML X6 UNID. ZERO ULTRA', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-04', 'MONSO6-04', '7800000011784', 'MONSTER 473ML X6 UNID. ULTRA PARADISE', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-05', 'MONSO6-05', '7800000011791', 'MONSTER 473ML X6 UNID. ORIGINAL', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-06', 'MONSO6-06', '7800000011807', 'MONSTER 473ML X6 UNID. ORIGINAL ZERO', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'MONSO6-07', 'MONSO6-07', '7800000011814', 'MONSTER 473ML X6 UNID. RIPPER', 'Coca-Cola', 5602, 8238, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'POWA1-01', 'POWA1-01', '7800000011821', 'POWERADE 1.1LT AZUL', 'Coca-Cola', 5134, 7550, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'POWA1-02', 'POWA1-02', '7800000011838', 'POWERADE 1.1LT ROJO', 'Coca-Cola', 5134, 7550, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'POWA1-03', 'POWA1-03', '7800000011845', 'POWERADE 1.1LT NARANJA', 'Coca-Cola', 5134, 7550, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VIT330-01', 'VIT330-01', '7800000011852', 'VITAL 330 ML VIDRIO X 12UNID. CON GAS', 'Coca-Cola', 5630, 8280, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VIT330-02', 'VIT330-02', '7800000011869', 'VITAL 330 ML VIDRIO X 12UNID. SIN GAS', 'Coca-Cola', 5630, 8280, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VITP-01', 'VITP-01', '7800000011876', 'VITAL 1LT SIN GAS', 'Coca-Cola', 3230, 4750, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VITSG16-01', 'VITSG16-01', '7800000011883', 'VITAL 1.6LT CON GAS', 'Coca-Cola', 3309, 4866, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VITSG16-02', 'VITSG16-02', '7800000011890', 'VITAL 1.6LT SIN GAS', 'Coca-Cola', 3309, 4866, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VITSG600-01', 'VITSG600-01', '7800000011906', 'VITAL 600ML CON GAS', 'Coca-Cola', 4039, 5940, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'VITSG600-02', 'VITSG600-02', '7800000011913', 'VITAL 600ML SIN GAS', 'Coca-Cola', 4039, 5940, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'nan-01', 'nan-01', '7800000011920', 'ALOE VERA 1.5ML X CAJA 12 OYE ORIGINAL', 'Score Energy', 68, 100, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'nan-02', 'nan-02', '7800000011937', 'ALOE VERA 1.5ML X CAJA 12 OYE PIÑA', 'Score Energy', 68, 100, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'nan-03', 'nan-03', '7800000011944', 'ALOE VERA 1.5ML X CAJA 12 OYE FRUTILLA', 'Score Energy', 68, 100, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-01', 'ALOEO-01', '7800000011951', 'ALOE VERA 500ML X CAJA 24 OYE ORIGINAL', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-02', 'ALOEO-02', '7800000011968', 'ALOE VERA 500ML X CAJA 24 OYE PIÑA', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-03', 'ALOEO-03', '7800000011975', 'ALOE VERA 500ML X CAJA 24 OYE FRUTILLA', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-04', 'ALOEO-04', '7800000011982', 'ALOE VERA 500ML X CAJA 24 OYE MANGO', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-05', 'ALOEO-05', '7800000011999', 'ALOE VERA 500ML X CAJA 24 OYE DURAZNO', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-06', 'ALOEO-06', '7800000012002', 'ALOE VERA 500ML X CAJA 24 OYE GRANADA', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ALOEO-07', 'ALOEO-07', '7800000012019', 'ALOE VERA 500ML X CAJA 24 OYE COCO', 'Score Energy', 12207, 17952, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ENER250-01', 'ENER250-01', '7800000012026', 'ENERGY DRINK 250ML ORIGINAL', 'Score Energy', 8840, 13000, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ENER250-02', 'ENER250-02', '7800000012033', 'ENERGY DRINK 250ML SANDIA', 'Score Energy', 8840, 13000, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ENER250-03', 'ENER250-03', '7800000012040', 'ENERGY DRINK 250ML FRUTOS TROPICALES', 'Score Energy', 8840, 13000, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ENERGY-01', 'ENERGY-01', '7800000012057', 'ENERGY DRYNK 500ML ORIGINAL', 'Score Energy', 12240, 18000, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ENERGY-02', 'ENERGY-02', '7800000012064', 'ENERGY DRYNK 500ML SANDIA', 'Score Energy', 12240, 18000, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ENERGY-03', 'ENERGY-03', '7800000012071', 'ENERGY DRYNK 500ML FRUTOS TROPICALES', 'Score Energy', 12240, 18000, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-01', 'FR2-01', '7800000012088', 'Fruna 2.0 LT COLA', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-02', 'FR2-02', '7800000012095', 'Fruna 2.0 LT PIÑA', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-03', 'FR2-03', '7800000012101', 'Fruna 2.0 LT PAPAYA', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-04', 'FR2-04', '7800000012118', 'Fruna 2.0 LT NARANJA', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-05', 'FR2-05', '7800000012125', 'Fruna 2.0 LT LIMON SODA', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-06', 'FR2-06', '7800000012132', 'Fruna 2.0 LT FRUTAL', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR2-07', 'FR2-07', '7800000012149', 'Fruna 2.0 LT GINGER ALE', 'Score Energy', 2373, 3490, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-01', 'FR500-01', '7800000012156', 'Fruna 500ml COLA', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-02', 'FR500-02', '7800000012163', 'Fruna 500ml PIÑA', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-03', 'FR500-03', '7800000012170', 'Fruna 500ml PAPAYA', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-04', 'FR500-04', '7800000012187', 'Fruna 500ml NARANJA', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-05', 'FR500-05', '7800000012194', 'Fruna 500ml LIMON SODA', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-06', 'FR500-06', '7800000012200', 'Fruna 500ml FRUTAL', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'FR500-07', 'FR500-07', '7800000012217', 'Fruna 500ml GINGER ALE', 'Score Energy', 2441, 3590, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'nan-01', 'nan-01', '7800000012224', 'SCORE WATER  CON GAS', 'Score Energy', 68, 100, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'nan-02', 'nan-02', '7800000012231', 'SCORE WATER  SIN GAS', 'Score Energy', 68, 100, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'nan-03', 'nan-03', '7800000012248', 'SCORE WATER  ALOE VERA', 'Score Energy', 68, 100, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-01', 'SCOREG-01', '7800000012255', 'SCORE 473ML GORILLA', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-02', 'SCOREG-02', '7800000012262', 'SCORE 473ML FRUIT PUNSH', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-03', 'SCOREG-03', '7800000012279', 'SCORE 473ML MANGO', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-04', 'SCOREG-04', '7800000012286', 'SCORE 473ML MOJITO', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-05', 'SCOREG-05', '7800000012293', 'SCORE 473ML BUBLE GUM', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-06', 'SCOREG-06', '7800000012309', 'SCORE 473ML ORIGINAL', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-07', 'SCOREG-07', '7800000012316', 'SCORE 473ML WATER MELON', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SCOREG-08', 'SCOREG-08', '7800000012323', 'SCORE 473ML RADICAL WHILE', 'Score Energy', 13382, 19680, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SOPA-01', 'SOPA-01', '7800000012330', 'SOPA MOLINOVA 94G X CAJA 12 POLLO', 'Score Energy', 6120, 9000, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SOPA-02', 'SOPA-02', '7800000012347', 'SOPA MOLINOVA 94G X CAJA 12 CARNE', 'Score Energy', 6120, 9000, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SOPA-03', 'SOPA-03', '7800000012354', 'SOPA MOLINOVA 94G X CAJA 12 CARNE PICANTE', 'Score Energy', 6120, 9000, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SOPA-04', 'SOPA-04', '7800000012361', 'SOPA MOLINOVA 94G X CAJA 12 CAMARON', 'Score Energy', 6120, 9000, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KFE-01', 'KFE-01', '7800000012378', 'CAFE HELADO NESCAFE X 6 UNID. LATE', 'Score Energy', 6324, 9300, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KFE-02', 'KFE-02', '7800000012385', 'CAFE HELADO NESCAFE X 6 UNID. MOCKA', 'Score Energy', 6324, 9300, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KFE-03', 'KFE-03', '7800000012392', 'CAFE HELADO NESCAFE X 6 UNID. ORIGINAL', 'Score Energy', 6324, 9300, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU125DES-01', 'CCU125DES-01', '7800000012408', 'CCU 1.25 DESECHABLE KEM', 'CCU', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU125DES-02', 'CCU125DES-02', '7800000012415', 'CCU 1.25 DESECHABLE LIMON', 'CCU', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU125DES-03', 'CCU125DES-03', '7800000012422', 'CCU 1.25 DESECHABLE BILZ', 'CCU', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU125DES-04', 'CCU125DES-04', '7800000012439', 'CCU 1.25 DESECHABLE PAP', 'CCU', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU125DES-05', 'CCU125DES-05', '7800000012446', 'CCU 1.25 DESECHABLE PEPSI', 'CCU', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'CCU125DES-06', 'CCU125DES-06', '7800000012453', 'CCU 1.25 DESECHABLE PEPSI ZERO', 'CCU', 3917, 5760, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ICE275-01', 'ICE275-01', '7800000012460', 'COCTEL CAPEL ICE 275 ML X 24 SANDIA', 'Licores', 12920, 19000, 0.19, 0.315, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ICE275-02', 'ICE275-02', '7800000012477', 'COCTEL CAPEL ICE 275 ML X 24 MOJITO', 'Licores', 12920, 19000, 0.19, 0.315, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ICE275-03', 'ICE275-03', '7800000012484', 'COCTEL CAPEL ICE 275 ML X 24 BERRIE', 'Licores', 12920, 19000, 0.19, 0.315, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ICE275-04', 'ICE275-04', '7800000012491', 'COCTEL CAPEL ICE 275 ML X 24 MANZANA', 'Licores', 12920, 19000, 0.19, 0.315, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'IRON-01', 'IRON-01', '7800000012507', 'ISOTONICA IRONADE 1LT ROJO', 'Licores', 3060, 4500, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'IRON-02', 'IRON-02', '7800000012514', 'ISOTONICA IRONADE 1LT AZUL', 'Licores', 3060, 4500, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'IRON-03', 'IRON-03', '7800000012521', 'ISOTONICA IRONADE 1LT NARANJA', 'Licores', 3060, 4500, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JC2-01', 'JC2-01', '7800000012538', 'JUGO CYRO 2LT PIÑA', 'Score Energy', 2890, 4250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JC2-02', 'JC2-02', '7800000012545', 'JUGO CYRO 2LT NARANJA', 'Score Energy', 2890, 4250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JC2-03', 'JC2-03', '7800000012552', 'JUGO CYRO 2LT FRUTILLA', 'Score Energy', 2890, 4250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JC2-04', 'JC2-04', '7800000012569', 'JUGO CYRO 2LT DURAZNO', 'Score Energy', 2890, 4250, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JUMEXM-01', 'JUMEXM-01', '7800000012576', 'JUMEX 355 X BANDEJA PIÑA', 'Score Energy', 10642, 15650, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JUMEXM-02', 'JUMEXM-02', '7800000012583', 'JUMEX 355 X BANDEJA PIÑA COCO', 'Score Energy', 10642, 15650, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JUMEXM-03', 'JUMEXM-03', '7800000012590', 'JUMEX 355 X BANDEJA MANGO', 'Score Energy', 10642, 15650, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JUMEXM-04', 'JUMEXM-04', '7800000012606', 'JUMEX 355 X BANDEJA DURAZNO', 'Score Energy', 10642, 15650, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JUMEXM-05', 'JUMEXM-05', '7800000012613', 'JUMEX 355 X BANDEJA PERA', 'Score Energy', 10642, 15650, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'JUMEXM-06', 'JUMEXM-06', '7800000012620', 'JUMEX 355 X BANDEJA MANZANA', 'Score Energy', 10642, 15650, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KAPOF-01', 'KAPOF-01', '7800000012637', 'KAPO X24 UNID PIÑA', 'Coca-Cola', 3944, 5800, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KAPOF-02', 'KAPOF-02', '7800000012644', 'KAPO X24 UNID MANZANA', 'Coca-Cola', 3944, 5800, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KAPOF-03', 'KAPOF-03', '7800000012651', 'KAPO X24 UNID FRAMBUESA', 'Coca-Cola', 3944, 5800, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'KAPOF-04', 'KAPOF-04', '7800000012668', 'KAPO X24 UNID NARANJA', 'Coca-Cola', 3944, 5800, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIFE3-01', 'LIFE3-01', '7800000012675', 'AGUA LIFE 3 LT CON GAS', 'Score Energy', 2441, 3590, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'LIFE3-02', 'LIFE3-02', '7800000012682', 'AGUA LIFE 3 LT SIN GAS', 'Score Energy', 2441, 3590, 0.19, 0.1, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SX-01', 'SX-01', '7800000012699', 'SUEROX 630ML SURTIDO SURTIDO', 'Score Energy', 12158, 17880, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SXF-01', 'SXF-01', '7800000012705', 'FASTYLE 630ML X 6UNID TROPICAL BLUE', 'Coca-Cola', 5372, 7900, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SXF-02', 'SXF-02', '7800000012712', 'FASTYLE 630ML X 6UNID FRUTILLA', 'Coca-Cola', 5372, 7900, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'SXF-03', 'SXF-03', '7800000012729', 'FASTYLE 630ML X 6UNID FRUTILLA KIWI', 'Coca-Cola', 5372, 7900, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ZO-01', 'ZO-01', '7800000012736', 'ENERGY ZOOM 473 ML ZOOM PURPLE', 'Score Energy', 10608, 15600, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ZO-02', 'ZO-02', '7800000012743', 'ENERGY ZOOM 473 ML ZOOM WHITE', 'Score Energy', 10608, 15600, 0.19, 0.18, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'ARROZ-01', 'ARROZ-01', '7800000012750', 'ARROZ MANGA 10 UNID 2GRADO', 'Abarrotes', 4726, 6950, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'HEX-01', 'HEX-01', '7800000012767', 'HUEVO EXTRA 6 BANDEJAS(180 UN) SOLO DESPACHO', 'Abarrotes', 24480, 36000, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
INSERT INTO products (id, tenant_id, internal_code, sku, barcode, name, brand, cost_price_clp, selling_price_clp, iva_rate, ila_rate, stock_current, stock_minimum, is_active)
VALUES (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'H1-01', 'H1-01', '7800000012774', 'HUEVO 1ERA 6 BANDEJAS (180 UN) SOLO DESPACHO', 'Abarrotes', 21760, 32000, 0.19, 0, 100, 15, TRUE)
ON CONFLICT (tenant_id, sku) DO UPDATE SET selling_price_clp = EXCLUDED.selling_price_clp, stock_current = EXCLUDED.stock_current;
