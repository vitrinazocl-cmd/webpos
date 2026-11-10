'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  Receipt, 
  CreditCard, 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Package, 
  AlertTriangle, 
  Database,
  ShoppingCart,
  Users
} from 'lucide-react';
import { AI_STOCK_INSIGHTS } from '../lib/mockData';

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<'today' | '30days'>('today');

  // Realistic Chilean retail KPIs
  const todayMetrics = {
    totalSales: 489500,
    boletasCount: 68,
    averageTicket: 7198,
    estimatedProfit: 171325, // ~35% gross margin
    marginPercentage: 35.0,
    customersServed: 64,
  };

  const monthlyMetrics = {
    totalSales: 14820000,
    boletasCount: 2045,
    averageTicket: 7246,
    estimatedProfit: 5187000,
    marginPercentage: 35.0,
    productsSold: 4180,
  };

  const hourlyData = [
    { hour: '09:00', sales: 18500 },
    { hour: '11:00', sales: 34200 },
    { hour: '13:00', sales: 62400 },
    { hour: '15:00', sales: 41000 },
    { hour: '17:00', sales: 78900 },
    { hour: '19:00', sales: 112000 },
    { hour: '21:00', sales: 98500 },
    { hour: '23:00', sales: 44000 },
  ];

  const maxHourlySale = Math.max(...hourlyData.map(d => d.sales));

  const topProducts = [
    { name: 'Coca Cola 1.5L Original', brand: 'Coca-Cola', qty: 38, revenue: 75620, pct: 15.4 },
    { name: 'Cerveza Cristal 473cc Lata', brand: 'CCU', qty: 32, revenue: 38400, pct: 7.8 },
    { name: 'Pisco Mistral 35° 750cc', brand: 'Mistral', qty: 11, revenue: 76890, pct: 15.7 },
    { name: 'Pan Castaño Blanco 550g', brand: 'Castaño', qty: 18, revenue: 35820, pct: 7.3 },
    { name: 'Monster Energy Ultra 473cc', brand: 'Monster', qty: 15, revenue: 28350, pct: 5.8 },
  ];

  const topBrands = [
    { brand: 'Coca-Cola Company', share: 28.4, growth: '+4.2%' },
    { brand: 'CCU Chile (Cristal, Mistral, Heineken)', share: 26.1, growth: '+2.8%' },
    { brand: 'Cervecería Chile (Corona, Becker)', share: 14.5, growth: '+7.1%' },
    { brand: 'Evercrisp / PepsiCo', share: 11.2, growth: '-1.2%' },
    { brand: 'Castaño Hermanos', share: 8.3, growth: '+1.9%' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Welcome + Quick Mode Selector + POS Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-white">Dashboard Ejecutivo</h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800">
              Botillería / Minimarket
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Resumen en tiempo real conectado al Data Lake Nacional de Consumo.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Time toggle */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setTimeRange('today')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                timeRange === 'today'
                  ? 'bg-cyan-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Hoy
            </button>
            <button
              onClick={() => setTimeRange('30days')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                timeRange === '30days'
                  ? 'bg-cyan-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Últimos 30 días
            </button>
          </div>

          <Link
            href="/pos"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Abrir Caja POS</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Card 1: Ventas */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">
              {timeRange === 'today' ? 'Ventas del Día' : 'Ventas 30 Días'}
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">
            ${(timeRange === 'today' ? todayMetrics.totalSales : monthlyMetrics.totalSales).toLocaleString('es-CL')}
          </div>
          <div className="flex items-center text-xs text-emerald-400 font-semibold mt-1">
            <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
            <span>+14.2% vs semana anterior</span>
          </div>
        </div>

        {/* Card 2: Boletas Emitidas */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Boletas Emitidas (SII)</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">
            {(timeRange === 'today' ? todayMetrics.boletasCount : monthlyMetrics.boletasCount).toLocaleString('es-CL')}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            100% transmitidas al SII
          </div>
        </div>

        {/* Card 3: Ticket Promedio */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Ticket Promedio</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">
            ${(timeRange === 'today' ? todayMetrics.averageTicket : monthlyMetrics.averageTicket).toLocaleString('es-CL')}
          </div>
          <div className="flex items-center text-xs text-purple-400 font-semibold mt-1">
            <span>2.8 ítems por boleta</span>
          </div>
        </div>

        {/* Card 4: Ganancia Estimada */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Utilidad Neta Est.</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-cyan-400">
            ${(timeRange === 'today' ? todayMetrics.estimatedProfit : monthlyMetrics.estimatedProfit).toLocaleString('es-CL')}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Margen bruto promedio: <span className="text-white font-bold">35.0%</span>
          </div>
        </div>

        {/* Card 5: Clientes Atendidos */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Clientes Atendidos</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">
            {timeRange === 'today' ? todayMetrics.customersServed : '1.840'}
          </div>
          <div className="text-[11px] text-amber-400 font-semibold mt-1">
            18% Clientes VIP recurrentes
          </div>
        </div>

      </div>

      {/* Hourly Sales Chart + AI Stock Predictor Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales by Hour (Interactive Bar Visualization) */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center">
                <Clock className="w-4 h-4 mr-2 text-cyan-400" />
                Ventas por Hora (Curva de Demanda en Tiempo Real)
              </h2>
              <p className="text-xs text-slate-400">
                Pico de venta detectado entre 19:00 y 22:00 hrs (hora punta botillería).
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-800 rounded-lg text-slate-300">
              Hoy
            </span>
          </div>

          {/* Bar Chart Container */}
          <div className="h-48 flex items-end justify-between gap-2 pt-6 pb-2 px-2 border-b border-slate-800">
            {hourlyData.map((d) => {
              const heightPct = Math.round((d.sales / maxHourlySale) * 100);
              const isPeak = d.hour === '19:00';

              return (
                <div key={d.hour} className="flex-1 flex flex-col items-center group relative">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[11px] px-2 py-1 rounded shadow pointer-events-none whitespace-nowrap z-20">
                    ${d.sales.toLocaleString('es-CL')}
                  </div>
                  
                  <div 
                    style={{ height: `${heightPct}%` }}
                    className={`w-full max-w-[42px] rounded-t-lg transition-all duration-500 ${
                      isPeak 
                        ? 'bg-gradient-to-t from-cyan-600 to-cyan-400 shadow-lg shadow-cyan-500/30'
                        : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                  />
                  <span className="text-[10px] text-slate-400 mt-2 font-mono">{d.hour}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 mt-4 px-1">
            <span>Apertura: 09:00</span>
            <span className="flex items-center text-cyan-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400 mr-1.5" />
              Hora Peak: 19:00 ($112.000 CLP)
            </span>
            <span>Cierre: 00:00</span>
          </div>
        </div>

        {/* AI Inventory Alert Widget */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 p-6 rounded-2xl border border-cyan-900/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">IA Predictiva de Stock</h3>
                  <span className="text-[10px] text-cyan-400">Modelo de Autonomía ROP</span>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">
                3 Alertas
              </span>
            </div>

            <div className="space-y-3 mt-4">
              {AI_STOCK_INSIGHTS.slice(0, 3).map((alert) => (
                <div 
                  key={alert.productId}
                  className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold text-slate-200">
                    <span className="truncate max-w-[170px]">{alert.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      alert.status === 'CRITICAL_STOCKOUT'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {alert.status === 'CRITICAL_STOCKOUT' ? '0 Días' : `${alert.daysRemaining} días restantes`}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">
                    {alert.aiMessage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/inventory"
            className="w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold text-center transition-colors border border-slate-700 flex items-center justify-center space-x-1.5"
          >
            <span>Gestionar Inventario y Órdenes</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

      {/* Top Products & Brand Intelligence Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Products Table */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center">
              <Package className="w-4 h-4 mr-2 text-cyan-400" />
              Productos Más Vendidos Hoy
            </h3>
            <span className="text-xs text-slate-400">Por unidades vendidas</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                  <th className="py-2.5 font-semibold">Producto</th>
                  <th className="py-2.5 font-semibold text-center">Unidades</th>
                  <th className="py-2.5 font-semibold text-right">Facturado</th>
                  <th className="py-2.5 font-semibold text-right">% Venta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {topProducts.map((p) => (
                  <tr key={p.name} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3">
                      <div className="font-semibold text-slate-200">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.brand}</div>
                    </td>
                    <td className="py-3 text-center font-bold text-white">
                      {p.qty} un.
                    </td>
                    <td className="py-3 text-right font-semibold text-cyan-400">
                      ${p.revenue.toLocaleString('es-CL')}
                    </td>
                    <td className="py-3 text-right text-slate-400">
                      {p.pct}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Brand Market Share Radar */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center">
                <Database className="w-4 h-4 mr-2 text-emerald-400" />
                Participación de Marcas (Data Lake Telemetry)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Comparativa local vs comuna (Providencia / Santiago)
              </p>
            </div>
            <Link
              href="/datalake"
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center"
            >
              <span>Ver Data Lake</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </Link>
          </div>

          <div className="space-y-4 mt-2">
            {topBrands.map((b) => (
              <div key={b.brand} className="text-xs">
                <div className="flex justify-between font-semibold text-slate-200 mb-1.5">
                  <span>{b.brand}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-400 font-normal">{b.growth}</span>
                    <span className="text-cyan-400 font-bold">{b.share}%</span>
                  </div>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${b.share}%` }}
                    className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-400 flex items-center justify-between">
            <span>Monetización B2B: Datos agregados y anonimizados listos para exportar.</span>
            <span className="text-emerald-400 font-bold">100% Ley 21.096</span>
          </div>
        </div>

      </div>

    </div>
  );
}
