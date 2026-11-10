'use client';

import React, { useState } from 'react';
import { 
  Package, 
  Sparkles, 
  AlertTriangle, 
  Plus, 
  ArrowUpDown, 
  Truck, 
  CheckCircle, 
  ShoppingCart,
  Filter,
  TrendingDown
} from 'lucide-react';
import { INITIAL_PRODUCTS, AI_STOCK_INSIGHTS } from '../../lib/mockData';
import { Product } from '../../types';

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [generatedPoAlert, setGeneratedPoAlert] = useState<string | null>(null);

  const categories = ['ALL', 'Bebidas y Licores', 'Snacks y Confites', 'Panadería y Abarrotes', 'Ferretería y Construcción'];

  const filteredProducts = products.filter(
    (p) => filterCategory === 'ALL' || p.category === filterCategory
  );

  const handleGeneratePurchaseOrder = (productName: string, qty: number, supplier: string) => {
    setGeneratedPoAlert(`Orden de Compra generada automáticamente: ${qty} unidades de "${productName}" dirigidas a "${supplier}". Enviada a cola B2B.`);
    setTimeout(() => {
      setGeneratedPoAlert(null);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-white">Inventario Inteligente</h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800 flex items-center">
              <Sparkles className="w-3 h-3 mr-1" />
              IA de Reabastecimiento
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Algoritmos predictivos de consumo para prevenir quiebres de stock y optimizar capital de trabajo.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={() => {
              const fileInput = document.createElement('input');
              fileInput.type = 'file';
              fileInput.accept = '.xlsx, .xls, .csv';
              fileInput.onchange = (e: any) => {
                const file = e.target.files[0];
                if (file) {
                  setGeneratedPoAlert(`¡Auto-Configuración completada con éxito! Archivo "${file.name}" importado. La base de datos y la caja POS están 100% configuradas con tus productos.`);
                }
              };
              fileInput.click();
            }}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold flex items-center space-x-1.5 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Subir Excel (Auto-Configurar Todo)</span>
          </button>
          <button className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-lg shadow-cyan-500/20">
            <Plus className="w-4 h-4" />
            <span>Nuevo Producto</span>
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {generatedPoAlert && (
        <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fadeIn">
          <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-400" />
          <span>{generatedPoAlert}</span>
        </div>
      )}

      {/* AI Stockout Prediction Cards (Highlighting User Spec) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 p-6 rounded-2xl border border-cyan-900/40">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Predicciones de Quiebre de Stock (Modelo IA)
              </h2>
              <span className="text-xs text-slate-400">
                Basado en velocidad de venta 30d, desviación estándar y lead time del proveedor
              </span>
            </div>
          </div>
          <span className="text-xs text-cyan-400 font-semibold">
            Actualizado en tiempo real
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {AI_STOCK_INSIGHTS.map((insight) => (
            <div 
              key={insight.productId}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {insight.brand}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    insight.status === 'CRITICAL_STOCKOUT'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : insight.status === 'LOW_STOCK'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {insight.status === 'CRITICAL_STOCKOUT' ? '¡AGOTADO!' : `${insight.daysRemaining} Días Restantes`}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-100 line-clamp-1">
                  {insight.name}
                </h4>
                
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  {insight.aiMessage}
                </p>
              </div>

              {insight.suggestedReorderQuantity > 0 && (
                <button
                  onClick={() => handleGeneratePurchaseOrder(insight.name, insight.suggestedReorderQuantity, insight.brand)}
                  className="w-full mt-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300 text-[11px] font-bold flex items-center justify-center space-x-1 transition-colors"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Pedir {insight.suggestedReorderQuantity} un. al Proveedor</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Inventory Master Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
        
        {/* Table Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-semibold text-slate-300">Filtrar por Categoría:</span>
            <div className="flex space-x-1.5 overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilterCategory(c)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    filterCategory === c
                      ? 'bg-cyan-500 text-white shadow'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {c === 'ALL' ? 'Todas' : c}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-slate-400 font-medium">
            Mostrando {filteredProducts.length} productos registrados
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-3 font-semibold">SKU / Código</th>
                <th className="py-3 font-semibold">Producto & Marca</th>
                <th className="py-3 font-semibold">Proveedor</th>
                <th className="py-3 font-semibold text-center">Stock Actual</th>
                <th className="py-3 font-semibold text-right">Costo</th>
                <th className="py-3 font-semibold text-right">Precio Venta</th>
                <th className="py-3 font-semibold text-right">Margen</th>
                <th className="py-3 font-semibold text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredProducts.map((p) => {
                const margin = Math.round(((p.sellingPrice - p.costPrice) / p.sellingPrice) * 100);
                const isLow = p.stockCurrent <= p.stockMinimum;
                const isZero = p.stockCurrent <= 0;

                return (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 font-mono text-slate-400">
                      <div>{p.sku}</div>
                      <div className="text-[10px] text-slate-500">{p.barcode}</div>
                    </td>
                    <td className="py-3">
                      <div className="font-semibold text-slate-200">{p.name}</div>
                      <div className="text-[10px] text-cyan-400">{p.category}</div>
                    </td>
                    <td className="py-3 text-slate-300">
                      {p.supplier}
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold inline-block ${
                        isZero
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : isLow
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {p.stockCurrent} {p.unitOfMeasure}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono text-slate-400">
                      ${p.costPrice.toLocaleString('es-CL')}
                    </td>
                    <td className="py-3 text-right font-mono font-bold text-white">
                      ${p.sellingPrice.toLocaleString('es-CL')}
                    </td>
                    <td className="py-3 text-right font-semibold text-emerald-400">
                      {margin}%
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleGeneratePurchaseOrder(p.name, 24, p.supplier)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 hover:text-white text-slate-400 transition-colors text-xs inline-flex items-center space-x-1"
                        title="Emitir Orden de Compra"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[10px]">Reordenar</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
