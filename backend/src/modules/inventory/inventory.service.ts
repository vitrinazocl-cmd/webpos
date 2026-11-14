import { Injectable } from '@nestjs/common';
import { TenantContext } from '../../core/tenancy/tenant.context';
import { DatabaseService } from '../../core/database/database.service';

export interface ProductStockPrediction {
  productId: string;
  sku: string;
  name: string;
  brand: string;
  currentStock: number;
  averageDailySales: number;
  daysRemaining: number;
  healthStatus: 'CRITICAL_STOCKOUT' | 'LOW_STOCK' | 'OPTIMAL' | 'OVERSTOCK';
  suggestedReorderQuantity: number;
  supplierLeadTimeDays: number;
  aiRecommendation: string;
}

@Injectable()
export class InventoryService {
  constructor(private readonly db: DatabaseService) {}

  /**
   * AI-Driven Inventory Stockout & Replenishment Forecaster
   * Combines moving average velocity, safety stock variance and supplier lead time
   */
  calculateStockPrediction(
    currentStock: number,
    salesLast30Days: number,
    supplierLeadTimeDays: number = 3,
    minStockThreshold: number = 10
  ): { daysRemaining: number; healthStatus: ProductStockPrediction['healthStatus']; suggestedQty: number; recommendation: string } {
    const avgDailyVelocity = Math.max(0.1, salesLast30Days / 30);
    const daysRemaining = Math.floor(currentStock / avgDailyVelocity);

    // Safety Stock = Lead Time (days) * Average Daily Velocity * Z-factor (1.65 for 95% service level)
    const safetyStock = Math.ceil(supplierLeadTimeDays * avgDailyVelocity * 1.65);
    const reorderPoint = Math.ceil(avgDailyVelocity * supplierLeadTimeDays + safetyStock);

    let healthStatus: ProductStockPrediction['healthStatus'] = 'OPTIMAL';
    let suggestedQty = 0;
    let recommendation = '';

    if (currentStock <= 0) {
      healthStatus = 'CRITICAL_STOCKOUT';
      suggestedQty = Math.ceil(avgDailyVelocity * 14) + safetyStock; // 14-day replenishment target
      recommendation = `AGOTADO: Estás perdiendo ventas estimadas de $${Math.round(avgDailyVelocity * 2500).toLocaleString('es-CL')}/día. Reabastecer inmediatamente.`;
    } else if (daysRemaining <= supplierLeadTimeDays + 2) {
      healthStatus = 'LOW_STOCK';
      suggestedQty = Math.ceil(avgDailyVelocity * 14) + safetyStock - currentStock;
      recommendation = `Te quedan ${daysRemaining} días de stock. Con el tiempo de entrega de ${supplierLeadTimeDays} días, sugerimos emitir Orden de Compra por ${suggestedQty} unidades hoy.`;
    } else if (daysRemaining > 60) {
      healthStatus = 'OVERSTOCK';
      recommendation = `Sobrestock detectado (${daysRemaining} días disponibles). Considera crear una promoción o pack para liberar capital de trabajo.`;
    } else {
      recommendation = `Nivel de inventario saludable (${daysRemaining} días de autonomía proyectada).`;
    }

    return {
      daysRemaining,
      healthStatus,
      suggestedQty: Math.max(0, suggestedQty),
      recommendation,
    };
  }

  async getAiInventoryInsights(): Promise<ProductStockPrediction[]> {
    return this.db.withTenantTransaction(async (client, tenantId) => {
      const res = await client.query(
        `SELECT id, sku, name, COALESCE(brand, 'Genérico') AS brand, stock_current, sales_count
         FROM products
         WHERE tenant_id = $1 AND deleted_at IS NULL AND is_active = TRUE
         ORDER BY days_autonomy ASC, stock_current ASC
         LIMIT 50`,
        [tenantId]
      );

      return res.rows.map((p: any) => {
        const currentStock = Number(p.stock_current || 0);
        const sales30d = Number(p.sales_count || 0);
        const forecast = this.calculateStockPrediction(currentStock, sales30d, 3);
        return {
          productId: p.id,
          sku: p.sku,
          name: p.name,
          brand: p.brand,
          currentStock,
          averageDailySales: Number((sales30d / 30).toFixed(1)),
          daysRemaining: forecast.daysRemaining,
          healthStatus: forecast.healthStatus,
          suggestedReorderQuantity: forecast.suggestedQty,
          supplierLeadTimeDays: 3,
          aiRecommendation: forecast.recommendation,
        };
      });
    });
  }
}
