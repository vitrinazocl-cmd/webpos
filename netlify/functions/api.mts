import type { Config, Context } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

const DEFAULT_TENANT_ID = "11111111-1111-1111-1111-111111111111";
const DEFAULT_USER_ID = "22222222-2222-2222-2222-222222222222";
const BASE_TRANSACTIONS_COUNT = 68;
const BASE_TOTAL_SALES_CLP = 489500;

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQ = 120;
const rateBucket = new Map<string, { count: number; resetAt: number }>();

function resolveDb() {
  const conn = process.env.NETLIFY_DB_URL || process.env.DATABASE_URL;
  return conn ? getDatabase({ connectionString: conn }) : getDatabase();
}

function getAllowedOrigin(req?: Request): string {
  const origin = req?.headers.get("origin") || "";
  const configured = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (origin && configured.includes(origin)) return origin;
  if (
    origin &&
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
  ) {
    return origin;
  }
  if (
    origin &&
    /^https:\/\/[a-z0-9-]+\.(netlify\.app|webprochile\.cl)$/i.test(origin)
  ) {
    return origin;
  }
  return configured[0] || "https://webprochile.cl";
}

function getCorsHeaders(req?: Request): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": getAllowedOrigin(req),
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, x-tenant-id, x-user-id, x-user-role",
    "Cache-Control": "no-store, no-cache, must-revalidate",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  };
}

function jsonResponse(data: unknown, status = 200, req?: Request, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...getCorsHeaders(req),
      ...(extraHeaders || {}),
    },
  });
}

function checkRateLimit(req: Request, path: string): { allowed: boolean; retryAfter: number } {
  const ip =
    req.headers.get("x-nf-client-connection-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const key = `${ip}:${path.startsWith("/api/sales") ? "sales" : "api"}`;
  const now = Date.now();
  const entry = rateBucket.get(key);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX_REQ) {
    return { allowed: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

function sanitizeText(val: unknown, maxLen = 200): string {
  return String(val ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

function escapeXml(val: string): string {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function resolveTenantContext(req: Request) {
  const hTenant = req.headers.get("x-tenant-id") || "";
  const hUser = req.headers.get("x-user-id") || "";
  return {
    tenantId: UUID_REGEX.test(hTenant) ? hTenant : DEFAULT_TENANT_ID,
    userId: UUID_REGEX.test(hUser) ? hUser : DEFAULT_USER_ID,
  };
}

function parseTaxRates(taxLabel?: string): { taxLabel: string; ivaRate: number; ilaRate: number } {
  const raw = String(taxLabel || "IVA 19%").trim();
  if (raw.includes("31.5")) return { taxLabel: raw, ivaRate: 0.19, ilaRate: 0.315 };
  if (raw.includes("20.5")) return { taxLabel: raw, ivaRate: 0.19, ilaRate: 0.205 };
  if (raw.includes("18")) return { taxLabel: raw, ivaRate: 0.19, ilaRate: 0.18 };
  if (raw.includes("10")) return { taxLabel: raw, ivaRate: 0.19, ilaRate: 0.1 };
  return { taxLabel: raw || "IVA 19%", ivaRate: 0.19, ilaRate: 0 };
}

function mapProductRow(row: Record<string, any>) {
  return {
    id: row.external_id || row.id,
    dbId: row.id,
    sku: row.sku,
    barcode: row.barcode || "",
    name: row.name,
    brand: row.brand || "Genérico",
    supplier: row.supplier_name || "Proveedor General",
    category: row.category_name || "Gaseosas & Refrescos",
    cost: Math.round(Number(row.cost_price_clp || 0)),
    price: Math.round(Number(row.selling_price_clp || 0)),
    stock: Math.round(Number(row.stock_current || 0)),
    days: Math.round(Number(row.days_autonomy ?? 15)),
    tax: row.tax_label || "IVA 19%",
    salesCount: Math.round(Number(row.sales_count || 0)),
    revenueClp: Math.round(Number(row.revenue_clp || 0)),
  };
}

function mapCustomerRow(row: Record<string, any>) {
  const fullName = [row.first_name, row.last_name].filter(Boolean).join(" ").trim();
  let favProducts = [];
  if (Array.isArray(row.favorite_products)) {
    favProducts = row.favorite_products;
  } else if (typeof row.favorite_products === "string") {
    try {
      favProducts = JSON.parse(row.favorite_products);
    } catch {
      favProducts = [];
    }
  }
  return {
    id: row.external_code || row.id,
    dbId: row.id,
    name: fullName,
    rut: row.rut || "",
    phone: row.phone || "",
    email: row.email || "",
    commune: row.commune || "Santiago",
    segment: row.segment_label || "Ocasional",
    favoriteCategory: row.favorite_category || "Gaseosas & Refrescos",
    favoriteBrand: row.favorite_brand || "CCU",
    archetype: row.archetype || "Consumidor Retail",
    purchasesCount: Number(row.total_orders_count || 0),
    totalSpent: Math.round(Number(row.total_spent_clp || 0)),
    avgTicket: Math.round(Number(row.avg_ticket_clp || 0)),
    loyaltyPoints: Number(row.loyalty_points || 0),
    lastDaysAgo: Number(row.last_days_ago ?? 0),
    favoriteProducts: favProducts,
  };
}

async function withTenantTx<T>(
  tenantId: string,
  fn: (client: any) => Promise<T>
): Promise<T> {
  const db = resolveDb();
  const client = await db.pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('app.current_tenant_id', $1, true)", [tenantId]);
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // ignore rollback errors
    }
    throw err;
  } finally {
    client.release();
  }
}

async function fetchBootstrapPayload(client: any, tenantId: string) {
  const [prodRes, custRes, salesAggRes, outboxRes] = await Promise.all([
    client.query(
      `SELECT id, external_id, sku, barcode, name, brand, supplier_name, category_name,
              tax_label, cost_price_clp, selling_price_clp, stock_current, days_autonomy,
              sales_count, revenue_clp
       FROM products
       WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
       ORDER BY
         CASE WHEN external_id LIKE 'prod-custom-%' THEN 0 ELSE 1 END,
         created_at DESC,
         barcode ASC`,
      [tenantId]
    ),
    client.query(
      `SELECT id, external_code, rut, first_name, last_name, email, phone, commune,
              segment_label, favorite_category, favorite_brand, archetype,
              total_spent_clp, total_orders_count, avg_ticket_clp, loyalty_points,
              last_days_ago, favorite_products
       FROM customers
       WHERE tenant_id = $1 AND deleted_at IS NULL
       ORDER BY external_code ASC NULLS LAST, first_name ASC`,
      [tenantId]
    ),
    client.query(
      `SELECT COUNT(*)::int AS db_sales_count,
              COALESCE(SUM(total_clp), 0)::numeric AS db_sales_total
       FROM sales
       WHERE tenant_id = $1 AND deleted_at IS NULL AND status = 'completed'`,
      [tenantId]
    ),
    client.query(
      `SELECT COUNT(*)::int AS outbox_count
       FROM outbox_lake_events`,
      []
    ),
  ]);

  const dbSalesCount = Number(salesAggRes.rows[0]?.db_sales_count || 0);
  const dbSalesTotal = Math.round(Number(salesAggRes.rows[0]?.db_sales_total || 0));

  return {
    ok: true,
    tenantId,
    products: prodRes.rows.map(mapProductRow),
    customers: custRes.rows.map(mapCustomerRow),
    metrics: {
      baseTransactions: BASE_TRANSACTIONS_COUNT,
      baseSalesClp: BASE_TOTAL_SALES_CLP,
      dbTransactions: dbSalesCount,
      dbSalesClp: dbSalesTotal,
      totalTransactions: BASE_TRANSACTIONS_COUNT + dbSalesCount,
      totalSalesClp: BASE_TOTAL_SALES_CLP + dbSalesTotal,
      outboxEvents: Number(outboxRes.rows[0]?.outbox_count || 0),
    },
  };
}

function buildDteXml(folio: number, totalClp: number, clientRut: string): string {
  const ts = new Date().toISOString();
  const safeRut = escapeXml(sanitizeText(clientRut || "66666666-6", 20));
  return `<TED version="1.0"><DD><RE>76192834-5</RE><TD>39</TD><F>${Math.round(folio)}</F><FE>${ts.slice(0, 10)}</FE><RR>${safeRut}</RR><MNT>${Math.round(totalClp)}</MNT><TSTED>${ts}</TSTED></DD></TED>`;
}

export default async function handler(req: Request, _context: Context): Promise<Response> {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: getCorsHeaders(req) });
  }

  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/api";
  const rl = checkRateLimit(req, path);
  if (!rl.allowed) {
    console.warn(JSON.stringify({ event: "RATE_LIMIT_EXCEEDED", path, ts: new Date().toISOString() }));
    return jsonResponse(
      { ok: false, error: "Demasiadas solicitudes. Intente nuevamente en unos segundos." },
      429,
      req,
      { "Retry-After": String(rl.retryAfter) }
    );
  }
  const { tenantId, userId } = resolveTenantContext(req);

  try {
    // 1. HEALTH CHECK
    if (req.method === "GET" && (path === "/api" || path === "/api/health")) {
      const data = await withTenantTx(tenantId, async (client) => {
        const nowRes = await client.query("SELECT NOW() AS server_time, current_database() AS db_name");
        const prodCount = await client.query(
          "SELECT COUNT(*)::int AS c FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE",
          [tenantId]
        );
        const custCount = await client.query(
          "SELECT COUNT(*)::int AS c FROM customers WHERE tenant_id = $1 AND deleted_at IS NULL",
          [tenantId]
        );
        const saleCount = await client.query(
          "SELECT COUNT(*)::int AS c FROM sales WHERE tenant_id = $1 AND deleted_at IS NULL",
          [tenantId]
        );
        const outboxCount = await client.query("SELECT COUNT(*)::int AS c FROM outbox_lake_events");

        return {
          ok: true,
          status: "connected",
          engine: "PostgreSQL (Netlify DB)",
          database: nowRes.rows[0]?.db_name || "postgres",
          serverTime: nowRes.rows[0]?.server_time,
          tenantId,
          counts: {
            products: prodCount.rows[0]?.c || 0,
            customers: custCount.rows[0]?.c || 0,
            sales: saleCount.rows[0]?.c || 0,
            outboxEvents: outboxCount.rows[0]?.c || 0,
          },
        };
      });
      return jsonResponse(data);
    }

    // 2. BOOTSTRAP INITIAL OPERATIONAL STATE
    if (req.method === "GET" && path === "/api/bootstrap") {
      const payload = await withTenantTx(tenantId, (client) => fetchBootstrapPayload(client, tenantId));
      return jsonResponse(payload);
    }

    // 3. PRODUCTS LIST / CREATE / BULK
    if (req.method === "GET" && path === "/api/products") {
      const products = await withTenantTx(tenantId, async (client) => {
        const res = await client.query(
          `SELECT id, external_id, sku, barcode, name, brand, supplier_name, category_name,
                  tax_label, cost_price_clp, selling_price_clp, stock_current, days_autonomy,
                  sales_count, revenue_clp
           FROM products
           WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
           ORDER BY CASE WHEN external_id LIKE 'prod-custom-%' THEN 0 ELSE 1 END, created_at DESC, barcode ASC`,
          [tenantId]
        );
        return res.rows.map(mapProductRow);
      });
      return jsonResponse({ ok: true, products });
    }

    if (req.method === "POST" && path === "/api/products/bulk") {
      const body = await req.json();
      const items: any[] = Array.isArray(body?.products) ? body.products : [];
      if (items.length === 0) {
        return jsonResponse({ ok: false, error: "Lista de productos vacía." }, 400);
      }

      const result = await withTenantTx(tenantId, async (client) => {
        await client.query(
          `UPDATE products SET is_active = FALSE, updated_at = NOW() WHERE tenant_id = $1 AND deleted_at IS NULL`,
          [tenantId]
        );

        const imported: any[] = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const sku = String(item.sku || `SKU-IMP-${Date.now()}-${i}`).trim().slice(0, 64);
          const barcode = item.barcode ? String(item.barcode).trim().slice(0, 64) : null;
          const externalId = String(item.id || `prod-imp-${Date.now()}-${i}`).slice(0, 64);
          const { taxLabel, ivaRate, ilaRate } = parseTaxRates(item.tax);
          const cost = Math.max(0, Number(item.cost) || 0);
          const price = Math.max(0, Number(item.price) || 0);
          const stock = Math.max(0, Number(item.stock) || 0);
          const days = Math.max(0, Number(item.days) || 15);
          const salesCount = Math.max(0, Math.round(Number(item.salesCount) || 0));
          const revenueClp = Math.max(0, Number(item.revenueClp) || 0);

          const upserted = await client.query(
            `INSERT INTO products (
                tenant_id, external_id, internal_code, sku, barcode, name, brand,
                supplier_name, category_name, tax_label, cost_price_clp, selling_price_clp,
                iva_rate, ila_rate, stock_current, days_autonomy, sales_count, revenue_clp,
                is_active, deleted_at, updated_at
             )
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,TRUE,NULL,NOW())
             ON CONFLICT (tenant_id, sku) DO UPDATE SET
               external_id = EXCLUDED.external_id,
               barcode = COALESCE(EXCLUDED.barcode, products.barcode),
               name = EXCLUDED.name,
               brand = EXCLUDED.brand,
               supplier_name = EXCLUDED.supplier_name,
               category_name = EXCLUDED.category_name,
               tax_label = EXCLUDED.tax_label,
               cost_price_clp = EXCLUDED.cost_price_clp,
               selling_price_clp = EXCLUDED.selling_price_clp,
               iva_rate = EXCLUDED.iva_rate,
               ila_rate = EXCLUDED.ila_rate,
               stock_current = EXCLUDED.stock_current,
               days_autonomy = EXCLUDED.days_autonomy,
               sales_count = EXCLUDED.sales_count,
               revenue_clp = EXCLUDED.revenue_clp,
               is_active = TRUE,
               deleted_at = NULL,
               updated_at = NOW()
             RETURNING id, external_id, sku, barcode, name, brand, supplier_name, category_name,
                       tax_label, cost_price_clp, selling_price_clp, stock_current, days_autonomy,
                       sales_count, revenue_clp`,
            [
              tenantId,
              externalId,
              sku,
              sku,
              barcode,
              String(item.name || "Producto Importado").slice(0, 255),
              String(item.brand || "Genérico").slice(0, 120),
              String(item.supplier || "Proveedor General").slice(0, 150),
              String(item.category || "Gaseosas & Refrescos").slice(0, 100),
              taxLabel,
              cost,
              price,
              ivaRate,
              ilaRate,
              stock,
              days,
              salesCount,
              revenueClp,
            ]
          );
          imported.push(mapProductRow(upserted.rows[0]));
        }

        await client.query(
          `INSERT INTO audit_logs (tenant_id, user_id, action, entity_name, new_values)
           VALUES ($1, $2, 'BULK_IMPORT_PRODUCTS', 'products', $3::jsonb)`,
          [tenantId, userId, JSON.stringify({ count: imported.length })]
        );

        return imported;
      });

      return jsonResponse({ ok: true, count: result.length, products: result });
    }

    if (req.method === "POST" && path === "/api/products") {
      const body = await req.json();
      const sku = String(body?.sku || "").trim();
      const name = String(body?.name || "").trim();
      if (!sku || !name) {
        return jsonResponse({ ok: false, error: "SKU y nombre son obligatorios." }, 400);
      }

      const product = await withTenantTx(tenantId, async (client) => {
        const externalId = String(body?.id || `prod-custom-${Date.now()}`).slice(0, 64);
        const barcode = body?.barcode ? String(body.barcode).trim().slice(0, 64) : null;
        const { taxLabel, ivaRate, ilaRate } = parseTaxRates(body?.tax);
        const cost = Math.max(0, Number(body?.cost) || 0);
        const price = Math.max(0, Number(body?.price) || 0);
        const stock = Math.max(0, Number(body?.stock) || 0);
        const days = Math.max(0, Number(body?.days) || 15);

        const res = await client.query(
          `INSERT INTO products (
              tenant_id, external_id, internal_code, sku, barcode, name, brand,
              supplier_name, category_name, tax_label, cost_price_clp, selling_price_clp,
              iva_rate, ila_rate, stock_current, days_autonomy, is_active
           )
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,TRUE)
           ON CONFLICT (tenant_id, sku) DO UPDATE SET
             barcode = COALESCE(EXCLUDED.barcode, products.barcode),
             name = EXCLUDED.name,
             brand = EXCLUDED.brand,
             supplier_name = EXCLUDED.supplier_name,
             category_name = EXCLUDED.category_name,
             tax_label = EXCLUDED.tax_label,
             cost_price_clp = EXCLUDED.cost_price_clp,
             selling_price_clp = EXCLUDED.selling_price_clp,
             stock_current = EXCLUDED.stock_current,
             days_autonomy = EXCLUDED.days_autonomy,
             is_active = TRUE,
             deleted_at = NULL,
             updated_at = NOW()
           RETURNING id, external_id, sku, barcode, name, brand, supplier_name, category_name,
                     tax_label, cost_price_clp, selling_price_clp, stock_current, days_autonomy,
                     sales_count, revenue_clp`,
          [
            tenantId,
            externalId,
            sku,
            sku,
            barcode,
            name.slice(0, 255),
            String(body?.brand || "Genérico").slice(0, 120),
            String(body?.supplier || "Proveedor General").slice(0, 150),
            String(body?.category || "Gaseosas & Refrescos").slice(0, 100),
            taxLabel,
            cost,
            price,
            ivaRate,
            ilaRate,
            stock,
            days,
          ]
        );

        const mapped = mapProductRow(res.rows[0]);
        await client.query(
          `INSERT INTO audit_logs (tenant_id, user_id, action, entity_name, entity_id, new_values)
           VALUES ($1, $2, 'CREATE_PRODUCT', 'products', $3, $4::jsonb)`,
          [tenantId, userId, mapped.dbId, JSON.stringify(mapped)]
        );
        return mapped;
      });

      return jsonResponse({ ok: true, product }, 201);
    }

    // 4. UPDATE OR DELETE SPECIFIC PRODUCT
    const productMatch = path.match(/^\/api\/products\/([^/]+)$/);
    if (productMatch) {
      const targetId = decodeURIComponent(productMatch[1]);

      if (req.method === "PUT") {
        const body = await req.json();
        const updated = await withTenantTx(tenantId, async (client) => {
          const { taxLabel, ivaRate, ilaRate } = parseTaxRates(body?.tax);
          const res = await client.query(
            `UPDATE products SET
               sku = COALESCE($3, sku),
               internal_code = COALESCE($3, internal_code),
               barcode = $4,
               name = COALESCE($5, name),
               brand = COALESCE($6, brand),
               supplier_name = COALESCE($7, supplier_name),
               category_name = COALESCE($8, category_name),
               tax_label = $9,
               iva_rate = $10,
               ila_rate = $11,
               cost_price_clp = $12,
               selling_price_clp = $13,
               stock_current = $14,
               days_autonomy = $15,
               updated_at = NOW()
             WHERE tenant_id = $1 AND deleted_at IS NULL AND (external_id = $2 OR id::text = $2)
             RETURNING id, external_id, sku, barcode, name, brand, supplier_name, category_name,
                       tax_label, cost_price_clp, selling_price_clp, stock_current, days_autonomy,
                       sales_count, revenue_clp`,
            [
              tenantId,
              targetId,
              body?.sku ? String(body.sku).trim() : null,
              body?.barcode ? String(body.barcode).trim() : null,
              body?.name ? String(body.name).trim() : null,
              body?.brand ? String(body.brand).trim() : null,
              body?.supplier ? String(body.supplier).trim() : null,
              body?.category ? String(body.category).trim() : null,
              taxLabel,
              ivaRate,
              ilaRate,
              Math.max(0, Number(body?.cost) || 0),
              Math.max(0, Number(body?.price) || 0),
              Math.max(0, Number(body?.stock) || 0),
              Math.max(0, Number(body?.days) || 15),
            ]
          );

          if (res.rows.length === 0) return null;
          const mapped = mapProductRow(res.rows[0]);
          await client.query(
            `INSERT INTO audit_logs (tenant_id, user_id, action, entity_name, entity_id, new_values)
             VALUES ($1, $2, 'UPDATE_PRODUCT', 'products', $3, $4::jsonb)`,
            [tenantId, userId, mapped.dbId, JSON.stringify(mapped)]
          );
          return mapped;
        });

        if (!updated) {
          return jsonResponse({ ok: false, error: "Producto no encontrado." }, 404);
        }
        return jsonResponse({ ok: true, product: updated });
      }

      if (req.method === "DELETE") {
        const deleted = await withTenantTx(tenantId, async (client) => {
          const stamp = Date.now();
          const res = await client.query(
            `UPDATE products SET
               is_active = FALSE,
               deleted_at = NOW(),
               sku = sku || '__del_' || $3,
               barcode = CASE WHEN barcode IS NOT NULL THEN barcode || '__del_' || $3 ELSE NULL END,
               updated_at = NOW()
             WHERE tenant_id = $1 AND deleted_at IS NULL AND (external_id = $2 OR id::text = $2)
             RETURNING id, external_id, name`,
            [tenantId, targetId, String(stamp)]
          );
          if (res.rows.length === 0) return null;
          await client.query(
            `INSERT INTO audit_logs (tenant_id, user_id, action, entity_name, entity_id, new_values)
             VALUES ($1, $2, 'DELETE_PRODUCT', 'products', $3, $4::jsonb)`,
            [tenantId, userId, res.rows[0].id, JSON.stringify({ name: res.rows[0].name })]
          );
          return res.rows[0];
        });

        if (!deleted) {
          return jsonResponse({ ok: false, error: "Producto no encontrado." }, 404);
        }
        return jsonResponse({ ok: true, deletedId: targetId });
      }
    }

    // 5. ATOMIC POS CHECKOUT (ACID + DTE + OUTBOX + AUDIT)
    if (req.method === "POST" && path === "/api/sales") {
      const body = await req.json();
      const rawItems: any[] = Array.isArray(body?.items) ? body.items : [];
      if (rawItems.length === 0) {
        return jsonResponse({ ok: false, error: "El carrito de venta está vacío." }, 400);
      }

      const paymentMethod = String(body?.paymentMethod || "EFECTIVO").toUpperCase();
      const customerExtId = body?.customerId ? String(body.customerId) : null;
      const requestedCash = Number(body?.cashReceived || 0);

      const saleResult = await withTenantTx(tenantId, async (client) => {
        const resolvedItems: Array<{
          dbProductId: string;
          extId: string;
          sku: string;
          barcode: string;
          name: string;
          brand: string;
          qty: number;
          costPrice: number;
          unitPrice: number;
          subtotal: number;
          newStock: number;
          newSalesCount: number;
          newRevenue: number;
          newDays: number;
        }> = [];

        let totalClp = 0;
        let totalCostClp = 0;

        for (const item of rawItems) {
          const itemId = String(item?.id || "");
          const qty = Math.max(1, Math.round(Number(item?.qty || 1)));
          const prodRes = await client.query(
            `SELECT id, external_id, sku, barcode, name, brand, cost_price_clp,
                    selling_price_clp, stock_current, sales_count, revenue_clp
             FROM products
             WHERE tenant_id = $1 AND deleted_at IS NULL AND (external_id = $2 OR id::text = $2)
             FOR UPDATE`,
            [tenantId, itemId]
          );
          if (prodRes.rows.length === 0) {
            throw new Error(`Producto no encontrado en BD: ${itemId}`);
          }
          const p = prodRes.rows[0];
          const unitPrice = Math.round(Number(item?.price ?? p.selling_price_clp));
          const costPrice = Math.round(Number(p.cost_price_clp || 0));
          const subtotal = unitPrice * qty;
          const newStock = Math.max(0, Math.round(Number(p.stock_current || 0)) - qty);
          const newSalesCount = Math.round(Number(p.sales_count || 0)) + qty;
          const newRevenue = Math.round(Number(p.revenue_clp || 0)) + subtotal;
          const dailyVel = Math.max(0.1, newSalesCount / 30);
          const newDays = Math.max(0, Math.floor(newStock / dailyVel));

          totalClp += subtotal;
          totalCostClp += costPrice * qty;

          resolvedItems.push({
            dbProductId: p.id,
            extId: p.external_id || p.id,
            sku: p.sku,
            barcode: p.barcode || "",
            name: p.name,
            brand: p.brand || "Genérico",
            qty,
            costPrice,
            unitPrice,
            subtotal,
            newStock,
            newSalesCount,
            newRevenue,
            newDays,
          });
        }

        let cashReceived = totalClp;
        let cashChange = 0;
        if (paymentMethod === "EFECTIVO") {
          cashReceived = requestedCash > 0 ? requestedCash : totalClp;
          if (cashReceived < totalClp) {
            throw new Error("El monto recibido en efectivo es menor al total.");
          }
          cashChange = Math.max(0, cashReceived - totalClp);
        }

        let customerDbId: string | null = null;
        let updatedCustomer: any = null;
        let clientRut = "66.666.666-6";
        const pointsEarned = Math.round(totalClp / 100);

        if (customerExtId) {
          const custRes = await client.query(
            `SELECT id, external_code, rut, total_spent_clp, total_orders_count, loyalty_points
             FROM customers
             WHERE tenant_id = $1 AND deleted_at IS NULL AND (external_code = $2 OR id::text = $2)
             FOR UPDATE`,
            [tenantId, customerExtId]
          );
          if (custRes.rows.length > 0) {
            const c = custRes.rows[0];
            customerDbId = c.id;
            clientRut = c.rut || "66.666.666-6";
            const newOrders = Number(c.total_orders_count || 0) + 1;
            const newSpent = Math.round(Number(c.total_spent_clp || 0)) + totalClp;
            const newAvg = Math.round(newSpent / Math.max(1, newOrders));
            const newPoints = Number(c.loyalty_points || 0) + pointsEarned;

            const upCust = await client.query(
              `UPDATE customers SET
                 total_orders_count = $2,
                 total_spent_clp = $3,
                 avg_ticket_clp = $4,
                 loyalty_points = $5,
                 last_days_ago = 0,
                 last_purchase_at = NOW(),
                 updated_at = NOW()
               WHERE id = $1
               RETURNING id, external_code, rut, first_name, last_name, email, phone, commune,
                         segment_label, favorite_category, favorite_brand, archetype,
                         total_spent_clp, total_orders_count, avg_ticket_clp, loyalty_points,
                         last_days_ago, favorite_products`,
              [customerDbId, newOrders, newSpent, newAvg, newPoints]
            );
            updatedCustomer = mapCustomerRow(upCust.rows[0]);
          }
        }

        const folioRes = await client.query(
          `SELECT COALESCE(MAX(sii_folio), 100400) + 1 AS next_folio FROM sales WHERE tenant_id = $1`,
          [tenantId]
        );
        const folio = Number(folioRes.rows[0]?.next_folio || 100401);
        const subtotalNeto = Math.round(totalClp / 1.19);
        const ivaClp = totalClp - subtotalNeto;
        const profitMargin = totalClp - totalCostClp;

        const saleInsert = await client.query(
          `INSERT INTO sales (
              tenant_id, user_id, customer_id, dte_type, sii_folio,
              subtotal_neto_clp, total_iva_clp, total_clp, total_cost_clp, profit_margin_clp, status
           )
           VALUES ($1,$2,$3,'boleta_electronica',$4,$5,$6,$7,$8,$9,'completed')
           RETURNING id, created_at`,
          [tenantId, userId, customerDbId, folio, subtotalNeto, ivaClp, totalClp, totalCostClp, profitMargin]
        );
        const saleId = saleInsert.rows[0].id;

        const updatedProducts: any[] = [];
        for (const item of resolvedItems) {
          await client.query(
            `INSERT INTO sale_items (
                sale_id, product_id, sku, barcode, name, brand, quantity,
                unit_cost_clp, unit_price_clp, subtotal_clp, total_clp
             )
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$10)`,
            [
              saleId,
              item.dbProductId,
              item.sku,
              item.barcode,
              item.name,
              item.brand,
              item.qty,
              item.costPrice,
              item.unitPrice,
              item.subtotal,
            ]
          );

          const upProd = await client.query(
            `UPDATE products SET
               stock_current = $2,
               sales_count = $3,
               revenue_clp = $4,
               days_autonomy = $5,
               updated_at = NOW()
             WHERE id = $1
             RETURNING id, external_id, sku, barcode, name, brand, supplier_name, category_name,
                       tax_label, cost_price_clp, selling_price_clp, stock_current, days_autonomy,
                       sales_count, revenue_clp`,
            [item.dbProductId, item.newStock, item.newSalesCount, item.newRevenue, item.newDays]
          );
          updatedProducts.push(mapProductRow(upProd.rows[0]));
        }

        await client.query(
          `INSERT INTO payments (sale_id, payment_method, amount_clp, tendered_amount_clp, change_amount_clp)
           VALUES ($1,$2,$3,$4,$5)`,
          [saleId, paymentMethod.toLowerCase(), totalClp, cashReceived, cashChange]
        );

        const xmlTed = buildDteXml(folio, totalClp, clientRut);
        await client.query(
          `INSERT INTO dte_documents (
              tenant_id, sale_id, tipo_dte, folio, rut_emisor, rut_receptor,
              monto_total, xml_ted, barcode_pdf417_data, sii_track_id, sii_status
           )
           VALUES ($1,$2,39,$3,'76192834-5',$4,$5,$6,$7,$8,'accepted')`,
          [tenantId, saleId, folio, clientRut, totalClp, xmlTed, `PDF417|39|${folio}|${totalClp}`, `SII-TRK-${folio}`]
        );

        // Update outbox row inserted by trg_sale_to_datalake_outbox with exact sale items
        const itemsJson = resolvedItems.map((i) => ({
          barcode: i.barcode,
          brand: i.brand,
          quantity: i.qty,
          unit_price: i.unitPrice,
          subtotal: i.subtotal,
        }));
        await client.query(
          `UPDATE outbox_lake_events
           SET payload = jsonb_set(
             jsonb_set(payload, '{items}', $2::jsonb),
             '{basket_summary,item_count}', to_jsonb($3::int)
           )
           WHERE aggregate_id = $1 AND aggregate_type = 'SALE_COMPLETED'`,
          [saleId, JSON.stringify(itemsJson), resolvedItems.length]
        );

        await client.query(
          `INSERT INTO audit_logs (tenant_id, user_id, action, entity_name, entity_id, new_values)
           VALUES ($1, $2, 'POS_CHECKOUT', 'sales', $3, $4::jsonb)`,
          [tenantId, userId, saleId, JSON.stringify({ folio, totalClp, paymentMethod, items: resolvedItems.length })]
        );

        const agg = await client.query(
          `SELECT COUNT(*)::int AS db_sales_count,
                  COALESCE(SUM(total_clp), 0)::numeric AS db_sales_total
           FROM sales WHERE tenant_id = $1 AND deleted_at IS NULL AND status = 'completed'`,
          [tenantId]
        );
        const dbSalesCount = Number(agg.rows[0]?.db_sales_count || 0);
        const dbSalesTotal = Math.round(Number(agg.rows[0]?.db_sales_total || 0));

        return {
          ok: true,
          saleId,
          folio,
          totalClp,
          subtotalNeto,
          iva: ivaClp,
          cashReceived,
          cashChange,
          pointsEarned,
          updatedProducts,
          updatedCustomer,
          metrics: {
            totalTransactions: BASE_TRANSACTIONS_COUNT + dbSalesCount,
            totalSalesClp: BASE_TOTAL_SALES_CLP + dbSalesTotal,
          },
        };
      });

      return jsonResponse(saleResult, 201);
    }

    // 6. SIMULATE BULK REAL SALES IN POSTGRES
    if (req.method === "POST" && path === "/api/simulate") {
      const body = await req.json().catch(() => ({}));
      const count = Math.min(100, Math.max(1, Math.round(Number(body?.count || 25))));

      const simResult = await withTenantTx(tenantId, async (client) => {
        const prodRes = await client.query(
          `SELECT id, external_id, sku, barcode, name, brand, cost_price_clp,
                  selling_price_clp, stock_current, sales_count, revenue_clp
           FROM products
           WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE`,
          [tenantId]
        );
        const custRes = await client.query(
          `SELECT id, external_code, rut, total_spent_clp, total_orders_count, loyalty_points
           FROM customers
           WHERE tenant_id = $1 AND deleted_at IS NULL`,
          [tenantId]
        );

        const prods = prodRes.rows;
        const custs = custRes.rows;
        if (prods.length === 0) {
          throw new Error("No hay productos activos para simular ventas.");
        }

        const folioRes = await client.query(
          `SELECT COALESCE(MAX(sii_folio), 100400) AS max_folio FROM sales WHERE tenant_id = $1`,
          [tenantId]
        );
        let nextFolio = Number(folioRes.rows[0]?.max_folio || 100400);

        const prodUpdates = new Map<string, { stock: number; salesCount: number; revenue: number; days: number }>();
        for (const p of prods) {
          const s = Math.round(Number(p.stock_current || 0));
          const sc = Math.round(Number(p.sales_count || 0));
          const rev = Math.round(Number(p.revenue_clp || 0));
          const vel = Math.max(0.1, sc / 30);
          prodUpdates.set(p.id, { stock: s, salesCount: sc, revenue: rev, days: Math.max(0, Math.floor(s / vel)) });
        }

        const custUpdates = new Map<string, { orders: number; spent: number; avg: number; points: number }>();
        for (const c of custs) {
          const orders = Number(c.total_orders_count || 0);
          const spent = Math.round(Number(c.total_spent_clp || 0));
          custUpdates.set(c.id, {
            orders,
            spent,
            avg: Number(c.avg_ticket_clp || 0),
            points: Number(c.loyalty_points || 0),
          });
        }

        let totalSimulatedClp = 0;
        const paymentMethods = ["efectivo", "debito", "credito", "transferencia"];

        for (let s = 0; s < count; s++) {
          const itemCount = Math.floor(1 + Math.random() * 3);
          let saleTotal = 0;
          let saleCost = 0;
          const chosen: Array<{ p: any; qty: number; subtotal: number }> = [];

          for (let k = 0; k < itemCount; k++) {
            const p = prods[Math.floor(Math.random() * prods.length)];
            const qty = Math.floor(1 + Math.random() * 2);
            const price = Math.round(Number(p.selling_price_clp || 0));
            const cost = Math.round(Number(p.cost_price_clp || 0));
            const sub = qty * price;
            saleTotal += sub;
            saleCost += qty * cost;

            const st = prodUpdates.get(p.id)!;
            st.stock = Math.max(0, st.stock - qty);
            st.salesCount += qty;
            st.revenue += sub;
            st.days = Math.max(0, Math.floor(st.stock / Math.max(0.1, st.salesCount / 30)));
            chosen.push({ p, qty, subtotal: sub });
          }

          let customerId: string | null = null;
          if (custs.length > 0 && Math.random() < 0.75) {
            const c = custs[Math.floor(Math.random() * custs.length)];
            customerId = c.id;
            const cs = custUpdates.get(c.id)!;
            cs.orders += 1;
            cs.spent += saleTotal;
            cs.avg = Math.round(cs.spent / cs.orders);
            cs.points = Math.round(cs.spent / 100);
          }

          nextFolio++;
          const subNeto = Math.round(saleTotal / 1.19);
          const iva = saleTotal - subNeto;
          const pm = paymentMethods[s % paymentMethods.length];

          const saleIns = await client.query(
            `INSERT INTO sales (
                tenant_id, user_id, customer_id, dte_type, sii_folio,
                subtotal_neto_clp, total_iva_clp, total_clp, total_cost_clp, profit_margin_clp, status
             )
             VALUES ($1,$2,$3,'boleta_electronica',$4,$5,$6,$7,$8,$9,'completed')
             RETURNING id`,
            [tenantId, userId, customerId, nextFolio, subNeto, iva, saleTotal, saleCost, saleTotal - saleCost]
          );
          const saleId = saleIns.rows[0].id;

          for (const ch of chosen) {
            await client.query(
              `INSERT INTO sale_items (
                  sale_id, product_id, sku, barcode, name, brand, quantity,
                  unit_cost_clp, unit_price_clp, subtotal_clp, total_clp
               )
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$10)`,
              [
                saleId,
                ch.p.id,
                ch.p.sku,
                ch.p.barcode || "",
                ch.p.name,
                ch.p.brand || "Genérico",
                ch.qty,
                Math.round(Number(ch.p.cost_price_clp || 0)),
                Math.round(Number(ch.p.selling_price_clp || 0)),
                ch.subtotal,
              ]
            );
          }

          await client.query(
            `INSERT INTO payments (sale_id, payment_method, amount_clp) VALUES ($1,$2,$3)`,
            [saleId, pm, saleTotal]
          );

          const outboxItems = chosen.map((ch) => ({
            barcode: ch.p.barcode || "",
            brand: ch.p.brand || "Genérico",
            quantity: ch.qty,
            unit_price: Math.round(Number(ch.p.selling_price_clp || 0)),
            subtotal: ch.subtotal,
          }));
          await client.query(
            `UPDATE outbox_lake_events
             SET payload = jsonb_set(
               jsonb_set(payload, '{items}', $2::jsonb),
               '{basket_summary,item_count}', to_jsonb($3::int)
             )
             WHERE aggregate_id = $1 AND aggregate_type = 'SALE_COMPLETED'`,
            [saleId, JSON.stringify(outboxItems), chosen.length]
          );

          totalSimulatedClp += saleTotal;
        }

        for (const [pid, st] of prodUpdates.entries()) {
          await client.query(
            `UPDATE products SET stock_current = $2, sales_count = $3, revenue_clp = $4, days_autonomy = $5, updated_at = NOW() WHERE id = $1`,
            [pid, st.stock, st.salesCount, st.revenue, st.days]
          );
        }

        for (const [cid, cs] of custUpdates.entries()) {
          await client.query(
            `UPDATE customers SET total_orders_count = $2, total_spent_clp = $3, avg_ticket_clp = $4, loyalty_points = $5, last_days_ago = 0, last_purchase_at = NOW(), updated_at = NOW() WHERE id = $1`,
            [cid, cs.orders, cs.spent, cs.avg, cs.points]
          );
        }

        await client.query(
          `INSERT INTO audit_logs (tenant_id, user_id, action, entity_name, new_values)
           VALUES ($1, $2, 'SIMULATE_SALES', 'sales', $3::jsonb)`,
          [tenantId, userId, JSON.stringify({ count, totalSimulatedClp })]
        );

        const fresh = await fetchBootstrapPayload(client, tenantId);
        return {
          ...fresh,
          simulatedCount: count,
          simulatedTotalClp: totalSimulatedClp,
        };
      });

      return jsonResponse(simResult, 201);
    }

    // 7. LIVE COPILOT INTELLIGENCE OVER POSTGRESQL
    if (req.method === "POST" && path === "/api/copilot") {
      const body = await req.json().catch(() => ({}));
      const q = String(body?.query || "").trim();
      if (!q) {
        return jsonResponse({ ok: false, error: "Consulta vacía." }, 400);
      }
      const qLow = q.toLowerCase();

      const answer = await withTenantTx(tenantId, async (client) => {
        if (qLow.includes("mas vendido") || qLow.includes("más vendido") || qLow.includes("estrella")) {
          const top = await client.query(
            `SELECT name, sales_count, revenue_clp
             FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
             ORDER BY sales_count DESC LIMIT 3`,
            [tenantId]
          );
          const list = top.rows
            .map((r: any) => `${r.name} (${r.sales_count} un., $${Math.round(Number(r.revenue_clp)).toLocaleString("es-CL")})`)
            .join(" · ");
          return `[PostgreSQL Live] Tus productos estrella son: ${list}.`;
        }

        if (qLow.includes("cliente") || qLow.includes("vip") || qLow.includes("frecuente")) {
          const totalRes = await client.query(
            `SELECT COUNT(*)::int AS total,
                    COUNT(*) FILTER (WHERE last_days_ago > 45)::int AS at_risk
             FROM customers WHERE tenant_id = $1 AND deleted_at IS NULL`,
            [tenantId]
          );
          const topCust = await client.query(
            `SELECT first_name, last_name, total_spent_clp
             FROM customers WHERE tenant_id = $1 AND deleted_at IS NULL
             ORDER BY total_spent_clp DESC LIMIT 3`,
            [tenantId]
          );
          const topList = topCust.rows
            .map((c: any) => `${c.first_name} ${c.last_name || ""} ($${Math.round(Number(c.total_spent_clp)).toLocaleString("es-CL")})`)
            .join(", ");
          return `[PostgreSQL Live] Tienes ${totalRes.rows[0].total} clientes registrados. Top 3 VIP: ${topList}. Además detectamos ${totalRes.rows[0].at_risk} clientes en riesgo (>45 días sin compra).`;
        }

        if (qLow.includes("comprar") || qLow.includes("stock") || qLow.includes("quiebre")) {
          const low = await client.query(
            `SELECT name, stock_current, days_autonomy
             FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
             ORDER BY days_autonomy ASC, stock_current ASC LIMIT 3`,
            [tenantId]
          );
          const list = low.rows
            .map((r: any) => `${r.name} (${Math.round(Number(r.stock_current))} un., ${r.days_autonomy} días)`)
            .join("; ");
          return `[PostgreSQL Live] Alerta de reposición: ${list}. Se recomienda emitir orden de compra preventiva.`;
        }

        if (qLow.includes("marca")) {
          const brands = await client.query(
            `SELECT COALESCE(brand, 'Genérico') AS brand,
                    COALESCE(SUM(revenue_clp), 0)::numeric AS rev
             FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
             GROUP BY 1 ORDER BY 2 DESC LIMIT 3`,
            [tenantId]
          );
          const list = brands.rows
            .map((b: any) => `${b.brand} ($${Math.round(Number(b.rev)).toLocaleString("es-CL")})`)
            .join(", ");
          return `[PostgreSQL Live] Participación real por ingresos de marca: ${list}.`;
        }

        const summary = await client.query(
          `SELECT
             (SELECT COUNT(*)::int FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE) AS p_count,
             (SELECT COUNT(*)::int FROM customers WHERE tenant_id = $1 AND deleted_at IS NULL) AS c_count,
             (SELECT COUNT(*)::int FROM sales WHERE tenant_id = $1 AND deleted_at IS NULL) AS s_count,
             (SELECT COALESCE(SUM(total_clp), 0)::numeric FROM sales WHERE tenant_id = $1 AND deleted_at IS NULL) AS s_sum`,
          [tenantId]
        );
        const row = summary.rows[0];
        const totalTx = BASE_TRANSACTIONS_COUNT + Number(row.s_count || 0);
        const totalRev = BASE_TOTAL_SALES_CLP + Math.round(Number(row.s_sum || 0));
        const avgTicket = Math.round(totalRev / Math.max(1, totalTx));
        return `[PostgreSQL Live] Operando con ${row.p_count} SKUs, ${row.c_count} clientes CRM y ${totalTx} boletas emitidas. Ticket promedio actual: $${avgTicket.toLocaleString("es-CL")} CLP.`;
      });

      return jsonResponse({ ok: true, answer });
    }

    // 8. CREATIVE STUDIO MARKETING & ASSET GENERATION AGENT
    if (req.method === "POST" && path === "/api/creative") {
      const body = await req.json().catch(() => ({}));
      const q = String(body?.query || "").trim();
      const mode = String(body?.mode || "flyer").toLowerCase();
      const pName = String(body?.productName || "Coca Cola 1.5L Original").trim();
      const store = String(body?.storeName || "Minimarket Don Tito").trim();

      const creativeResult = await withTenantTx(tenantId, async (client) => {
        // Try to fetch product details from PostgreSQL if available
        let productRow = null;
        if (body?.productId) {
          const res = await client.query(
            `SELECT name, brand, selling_price_clp, category_name FROM products WHERE (id = $1 OR external_id = $1) AND tenant_id = $2 LIMIT 1`,
            [body.productId, tenantId]
          );
          if (res.rows.length > 0) productRow = res.rows[0];
        }

        const name = productRow ? productRow.name : pName;
        const brand = productRow ? (productRow.brand || "Retail") : "Retail Chile";
        const price = productRow ? Math.round(Number(productRow.selling_price_clp)) : 2500;
        const offerPrice = Math.max(100, Math.round((price * 0.8) / 10) * 10);

        let answer = "";
        let headline = `¡OFERTÓN EN ${name.toUpperCase()}!`;
        let badge = "-20% DCTO";

        if (mode === "video") {
          headline = `¡SUPER PROMO VIDEO: ${name.toUpperCase()}!`;
          answer = `[Creative Agent] Guion publicitario generado para ${store} promocionando ${name} a $${offerPrice.toLocaleString("es-CL")} CLP con locución comercial chilena y formato Reel/Status 9:16.`;
        } else if (mode === "photo") {
          headline = `PACKSHOT 4K: ${name.toUpperCase()}`;
          answer = `[Creative Agent] Sesión de fotografía comercial 4K generada para ${name} con iluminación de estudio, fondo minimalista y reflejos de catálogo e-commerce.`;
        } else if (mode === "logo") {
          headline = `IDENTIDAD DE MARCA: ${store.toUpperCase()}`;
          answer = `[Creative Agent] Logotipo vectorial y mockups de fachada comercial, delantal y boleta POS generados para ${store}.`;
        } else {
          answer = `[Creative Agent] Afiche promocional de alto impacto diseñado para ${name} con precio gigante de $${offerPrice.toLocaleString("es-CL")} CLP, badge de descuento y código QR para WhatsApp.`;
        }

        const script = `⏱️ [00:00 - 00:03] LOCUTOR: ¡Vecinas y vecinos de ${store}! ¡Llegó el ofertón del día!\n⏱️ [00:03 - 00:07] LOCUTOR: ${name} fresquita para disfrutar en casa.\n⏱️ [00:07 - 00:11] LOCUTOR: ¡A solo $${offerPrice.toLocaleString("es-CL")} CLP con ${badge}!\n⏱️ [00:11 - 00:15] LOCUTOR: ¡Pide al WhatsApp o visítanos hoy mismo en ${store}!`;
        const prompt = `Commercial product photography of ${name}, brand ${brand}, studio lighting, ultra-high resolution 8k, modern clean retail shelf, photorealistic packshot.`;

        return {
          answer,
          headline,
          badge,
          product: { name, brand, price, offerPrice },
          script,
          prompt,
          storeName: store,
        };
      });

      return jsonResponse({ ok: true, creative: creativeResult });
    }

    return jsonResponse({ ok: false, error: "Ruta no encontrada." }, 404, req);
  } catch (err: any) {
    const requestId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    console.error(
      JSON.stringify({
        event: "API_INTERNAL_ERROR",
        requestId,
        path,
        method: req.method,
        message: err?.message,
        code: err?.code,
        ts: new Date().toISOString(),
      })
    );
    return jsonResponse(
      {
        ok: false,
        error: "Error interno del servidor. Contacte a soporte con el código de referencia.",
        requestId,
      },
      500,
      req
    );
  }
}

export const config: Config = {
  path: ["/api", "/api/*"],
};
