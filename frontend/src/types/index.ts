export type BusinessType = 
  | 'almacen'
  | 'botilleria'
  | 'minimarket'
  | 'ferreteria'
  | 'farmacia'
  | 'veterinaria'
  | 'panaderia'
  | 'cafeteria'
  | 'restaurante'
  | 'distribuidora';

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  description?: string;
  brand: string;
  category: string;
  subCategory?: string;
  supplier: string;
  costPrice: number;
  sellingPrice: number;
  stockCurrent: number;
  stockMinimum: number;
  ivaRate: number; // 0.19 default
  unitOfMeasure: 'UN' | 'KG' | 'LT' | 'PACK';
  imageUrl?: string;
  status: 'active' | 'inactive';
}

export interface CartItem {
  product: Product;
  quantity: number;
  unitPrice: number;
  discount: number;
  subtotal: number;
}

export type PaymentMethod = 'efectivo' | 'debito' | 'credito' | 'transferencia' | 'mixto';

export interface PaymentRecord {
  method: PaymentMethod;
  amount: number;
  tendered?: number;
  change?: number;
  authCode?: string;
}

export interface SaleTransaction {
  id: string;
  saleNumber: number;
  timestamp: string;
  dteType: 'boleta_electronica' | 'boleta_exenta' | 'factura' | 'nota_credito';
  dteFolio: number;
  items: CartItem[];
  subtotalNeto: number;
  iva: number;
  total: number;
  totalCost: number;
  profit: number;
  payments: PaymentRecord[];
  cashierName: string;
  customerRut?: string;
  customerName?: string;
}

export interface Customer {
  id: string;
  rut: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  segment: 'VIP' | 'Frecuente' | 'Ocasional' | 'Inactivo';
  totalSpent: number;
  ordersCount: number;
  lastPurchaseDate: string;
}

export interface AiStockInsight {
  productId: string;
  name: string;
  brand: string;
  currentStock: number;
  averageDailySales: number;
  daysRemaining: number;
  status: 'CRITICAL_STOCKOUT' | 'LOW_STOCK' | 'OPTIMAL' | 'OVERSTOCK';
  suggestedReorderQuantity: number;
  aiMessage: string;
}

export interface NationalMarketShare {
  brand: string;
  category: string;
  marketSharePercentage: number;
  unitsLast30Days: number;
  revenueClp: number;
  averagePriceClp: number;
  growthMoM: number;
  topRegion: string;
}
