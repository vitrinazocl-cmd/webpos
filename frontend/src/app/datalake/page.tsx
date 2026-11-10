'use client';

import React, { useState } from 'react';
import { 
  Database, 
  TrendingUp, 
  ShieldCheck, 
  Globe2, 
  Layers, 
  BarChart4, 
  Download, 
  Key, 
  Sparkles,
  Search,
  ExternalLink,
  Flame,
  Building2
} from 'lucide-react';
import { NATIONAL_MARKET_SHARES } from '../../lib/mockData';

export default function DataLakePage() {
  const [selectedCategory, setSelectedCategory] = useState('Gaseosas & Refrescos');
  const [selectedRegion, setSelectedRegion] = useState('ALL');

  const categories = [
    'Gaseosas & Refrescos',
    'Cervezas',
    'Bebidas Energéticas',
    'Snacks Salados',
    'Licores y Destilados',
    'Ferretería y Herramientas',
  ];

  const regions = [
    { name: 'Nivel Nacional (Chile)', code: 'ALL', stores: '14.280 locales' },
    { name: 'Región Metropolitana', code: 'RM', stores: '7.450 locales' },
    { name: 'Valparaíso & Viña', code: 'VAL', stores: '2.180 locales' },
    { name: 'Biobío (Concepción)', code: 'BIO', stores: '1.920 locales' },
    { name: 'Antofagasta / Norte', code: 'ANT', stores: '1.340 locales' },
    { name: 'Los Lagos / Sur', code: 'SUR', stores: '1.390 locales' },
  ];

  const emergingProducts = [
    { name: 'Monster Energy Ultra White 473cc', brand: 'Monster', growth: '+42.3%', velocity: '142 sc/min', category: 'Energéticas' },
    { name: 'Cerveza Becker Lata 473cc', brand: 'Cervecería Chile', growth: '+24.1%', velocity: '98 sc/min', category: 'Cervezas' },
    { name: 'Bebida Limón Soda Zero 1.5L', brand: 'CCU', growth: '+19.5%', velocity: '76 sc/min', category: 'Refrescos' },
    { name: 'Papas Lays Corte Americano 220g', brand: 'Evercrisp', growth: '+15.8%', velocity: '65 sc/min', category: 'Snacks' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Strategic Header & Thesis Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-2xl border border-indigo-900/50 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <Database className="w-6 h-6" />
              </span>
              <h1 className="text-2xl font-black text-white">
                Data Lake Nacional de Consumo (B2B Market Intelligence)
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Live Nielsen-Killer
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
              Plataforma de inteligencia de mercado en tiempo real. Captura cada escaneo de código de barras a lo largo de miles de puntos de venta independientes en Chile, transformando datos operativos anónimos en cuota de mercado, elasticidad de precios y tendencias de consumo para marcas FMCG y distribuidores.
            </p>
          </div>

          {/* Compliance & Anonymity Badge */}
          <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl flex items-center space-x-3 lg:max-w-xs">
            <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">Privacidad Certificada</div>
              <div className="text-[10px] text-slate-400">
                K-Anonymity ≥ 15, Hashing Argon2/HMAC sin RUT visible. Cumplimiento Ley 21.096 y GDPR.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time National Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">
            Transacciones Procesadas Hoy
          </div>
          <div className="text-2xl font-black text-white">
            1.482.903
          </div>
          <div className="text-[11px] text-emerald-400 font-bold mt-1 flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
            1.240 escaneos por segundo (Peak)
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">
            Comercios Activos Transmitiendo
          </div>
          <div className="text-2xl font-black text-cyan-400">
            14.280 Puntos de Venta
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            En 346 comunas de Chile
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">
            Volumen Sell-Out Monitoreado
          </div>
          <div className="text-2xl font-black text-white">
            $24.580M CLP / mes
          </div>
          <div className="text-[11px] text-indigo-400 font-bold mt-1">
            Canal Tradicional e Independiente
          </div>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">
            Marcas & Fabricantes Clientes
          </div>
          <div className="text-2xl font-black text-purple-400">
            38 Marcas Enterprise
          </div>
          <div className="text-[11px] text-purple-300 font-medium mt-1">
            CCU, Andina, Nestlé, Cervecería Chile
          </div>
        </div>

      </div>

      {/* Category Intelligence & Market Share Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Real-Time Market Share Radar */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-base font-bold text-white flex items-center">
                <BarChart4 className="w-5 h-5 mr-2 text-cyan-400" />
                Market Share Radar por Fabricante
              </h2>
              <span className="text-xs text-slate-400">
                Participación porcentual de ventas sell-out en tiempo real
              </span>
            </div>

            {/* Region selector */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              {regions.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Tabs */}
          <div className="flex space-x-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === c
                    ? 'bg-cyan-500 text-white shadow'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Market Share Cards List */}
          <div className="space-y-4">
            {NATIONAL_MARKET_SHARES.map((item) => (
              <div 
                key={item.brand}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <span className="font-bold text-slate-100 text-sm">{item.brand}</span>
                    <span className="text-[11px] text-slate-400 ml-2">({item.category})</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`font-semibold ${item.growthMoM >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {item.growthMoM >= 0 ? `+${item.growthMoM}%` : `${item.growthMoM}%`} MoM
                    </span>
                    <span className="text-base font-black text-cyan-400">
                      {item.marketSharePercentage}% Share
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden mb-2.5">
                  <div 
                    style={{ width: `${item.marketSharePercentage}%` }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-400 pt-1 border-t border-slate-900">
                  <div>
                    Unidades 30d: <span className="font-semibold text-slate-200">{(item.unitsLast30Days / 1000).toLocaleString('es-CL')}k</span>
                  </div>
                  <div>
                    Facturación: <span className="font-semibold text-slate-200">${(item.revenueClp / 1000000).toFixed(0)}M CLP</span>
                  </div>
                  <div>
                    Precio Promedio: <span className="font-semibold text-slate-200">${item.averagePriceClp.toLocaleString('es-CL')}</span>
                  </div>
                  <div>
                    Foco: <span className="font-semibold text-cyan-300">{item.topRegion}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Col: Emerging Viral Products & B2B Commercialization */}
        <div className="space-y-6">
          
          {/* Emerging Viral Brands Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Flame className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-sm font-bold text-white">Productos Emergentes (Spike 7D)</h3>
                <span className="text-[10px] text-slate-400">Crecimiento antes de llegar a retail masivo</span>
              </div>
            </div>

            <div className="space-y-3">
              {emergingProducts.map((p) => (
                <div key={p.name} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                  <div className="flex justify-between font-bold text-slate-200">
                    <span className="truncate max-w-[170px]">{p.name}</span>
                    <span className="text-emerald-400">{p.growth}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>Marca: {p.brand}</span>
                    <span className="font-mono text-cyan-400">{p.velocity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* B2B API Monetization Box */}
          <div className="bg-gradient-to-br from-indigo-950/60 to-slate-900 rounded-2xl border border-indigo-800/60 p-6">
            <div className="flex items-center space-x-2 mb-3">
              <Building2 className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">Acceso API Enterprise B2B</h3>
            </div>
            
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Integra el stream de telemetría de consumo nacional en tu Snowflake, BigQuery, Databricks o ERP corporativo.
            </p>

            <div className="space-y-2 mb-4 text-xs font-mono">
              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
                <span>Kafka Endpoint:</span>
                <span className="text-cyan-400 font-bold">kafka.datalake.webpos.ai:9092</span>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
                <span>Contratos:</span>
                <span className="text-emerald-400 font-bold">$5.000 USD / mes</span>
              </div>
            </div>

            <button className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors shadow-lg shadow-indigo-600/25">
              <Key className="w-4 h-4" />
              <span>Solicitar Credenciales API Enterprise</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
