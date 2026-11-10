import { Injectable } from '@nestjs/common';
import { TenantContext } from '../../core/tenancy/tenant.context';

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
    const tenantId = TenantContext.getTenantId();

    // In a live environment, this queries PostgreSQL RLS products & sales tables
    const sampleProducts = [
      { id: '1', sku: 'BEB-001', name: 'Coca Cola 1.5L Original', brand: 'Coca Cola', stock: 16, sales30d: 60, leadTime: 2 },
      { id: '2', sku: 'CER-002', name: 'Cerveza Corona 330ml Pack 6', brand: 'Corona', stock: 4, sales30d: 45, leadTime: 3 },
      { id: '3', sku: 'SNA-003', name: 'Papas Fritas Lays Clásicas 250g', brand: 'Lays', stock: 0, sales30d: 80, leadTime: 4 },
      { id: '4', sku: 'PAN-004', name: 'Pan de Molde Castaño Blanco 550g', brand: 'Castaño', stock: 28, sales30d: 90, leadTime: 1 },
      { id: '5', sku: 'LIC-005', name: 'Pisco Mistral 35° 750ml', brand: 'Mistral', stock: 65, sales30d: 18, leadTime: 3 },
    ];

    return sampleProducts.map(p => {
      const forecast = this.calculateStockPrediction(p.stock, p.sales30d, p.leadTime);
      return {
        productId: p.id,
        sku: p.sku,
        name: p.name,
        brand: p.brand,
        currentStock: p.stock,
        averageDailySales: Number((p.sales30d / 30).toFixed(1)),
        daysRemaining: forecast.daysRemaining,
        healthStatus: forecast.healthStatus,
        suggestedReorderQuantity: forecast.suggestedQty,
        supplierLeadTimeDays: p.leadTime,
        aiRecommendation: forecast.recommendation,
      };
    });
  }
}
