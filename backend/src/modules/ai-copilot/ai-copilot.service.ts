import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../core/database/database.service';

export interface AiChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  dataCard?: {
    type: 'metric' | 'table' | 'recommendation' | 'alert';
    title: string;
    metrics?: { label: string; value: string; trend?: string }[];
    rows?: Record<string, any>[];
  };
}

@Injectable()
export class AiCopilotService {
  constructor(private readonly db: DatabaseService) {}

  async askBusinessCopilot(query: string): Promise<AiChatMessage> {
    const cleanQuery = query.toLowerCase().trim();

    return this.db.withTenantTransaction(async (client, tenantId) => {
      if (cleanQuery.includes('más vendido') || cleanQuery.includes('mas vendido') || cleanQuery.includes('top producto')) {
        const res = await client.query(
          `SELECT name, sales_count, revenue_clp,
                  CASE WHEN selling_price_clp > 0 THEN ROUND(((selling_price_clp - cost_price_clp) / selling_price_clp) * 100) ELSE 0 END AS margin_pct
           FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
           ORDER BY sales_count DESC LIMIT 3`,
          [tenantId]
        );
        const top = res.rows[0];
        return {
          role: 'assistant',
          content: top
            ? `Tu producto estrella registrado en PostgreSQL es **${top.name}** con **${top.sales_count} unidades** e ingresos de **$${Math.round(Number(top.revenue_clp)).toLocaleString('es-CL')} CLP**.`
            : 'No hay productos registrados todavía.',
          dataCard: {
            type: 'table',
            title: 'Top 3 Productos Más Vendidos (PostgreSQL)',
            rows: res.rows.map((r: any) => ({
              Producto: r.name,
              Unidades: Number(r.sales_count),
              Total: `$${Math.round(Number(r.revenue_clp)).toLocaleString('es-CL')} CLP`,
              Margen: `${r.margin_pct}%`,
            })),
          },
        };
      }

      if (cleanQuery.includes('comprar') || cleanQuery.includes('reabastecer') || cleanQuery.includes('pedir') || cleanQuery.includes('quedan') || cleanQuery.includes('stock')) {
        const res = await client.query(
          `SELECT name, stock_current, days_autonomy, COALESCE(supplier_name, 'Proveedor') AS supplier_name
           FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
           ORDER BY days_autonomy ASC, stock_current ASC LIMIT 3`,
          [tenantId]
        );
        return {
          role: 'assistant',
          content: `Según los niveles reales de inventario en PostgreSQL, estos son los **3 productos con menor autonomía**:`,
          dataCard: {
            type: 'recommendation',
            title: 'Sugerencia de Reabastecimiento Inteligente',
            rows: res.rows.map((r: any) => ({
              Producto: r.name,
              Estado: `${Math.round(Number(r.stock_current))} un. (${r.days_autonomy} días)`,
              Proveedor: r.supplier_name,
            })),
          },
        };
      }

      if (cleanQuery.includes('cliente') || cleanQuery.includes('inactivo') || cleanQuery.includes('disminuido') || cleanQuery.includes('crm')) {
        const res = await client.query(
          `SELECT first_name, last_name, rut, last_days_ago, total_spent_clp
           FROM customers WHERE tenant_id = $1 AND deleted_at IS NULL AND last_days_ago > 45
           ORDER BY total_spent_clp DESC LIMIT 5`,
          [tenantId]
        );
        return {
          role: 'assistant',
          content: `Detectamos **${res.rows.length}+ clientes** en riesgo de inactividad (>45 días sin compra) en la base CRM.`,
          dataCard: {
            type: 'table',
            title: 'Clientes en Riesgo de Inactividad (RFM)',
            rows: res.rows.map((c: any) => ({
              Nombre: `${c.first_name} ${c.last_name || ''}`.trim(),
              Rut: c.rut,
              UltimaCompra: `Hace ${c.last_days_ago} días`,
              GastoHistorico: `$${Math.round(Number(c.total_spent_clp)).toLocaleString('es-CL')} CLP`,
            })),
          },
        };
      }

      const counts = await client.query(
        `SELECT
           (SELECT COUNT(*)::int FROM products WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE) AS p_count,
           (SELECT COUNT(*)::int FROM customers WHERE tenant_id = $1 AND deleted_at IS NULL) AS c_count`,
        [tenantId]
      );
      return {
        role: 'assistant',
        content: `Conectado a PostgreSQL (${counts.rows[0].p_count} SKUs activos, ${counts.rows[0].c_count} clientes CRM). Puedes preguntarme por **productos más vendidos**, **reposición de stock**, o **clientes VIP/en riesgo**.`,
      };
    });
  }
}
