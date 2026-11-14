'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart2, 
  Activity, 
  PieChart, 
  TrendingUp, 
  Zap, 
  Play, 
  Pause, 
  RefreshCw,
  Store,
  Users,
  Building2,
  FileSpreadsheet
} from 'lucide-react';
import { REAL_INVENTORY_PRODUCTS } from '@/lib/realInventory2026';

export default function ReportsAndBiPage() {
  const [autoStream, setAutoStream] = useState(false);
  const [salesVelocity, setSalesVelocity] = useState(18500);
  const [lastSaleAmount, setLastSaleAmount] = useState(8400);
  const [lastSaleProduct, setLastSaleProduct] = useState('Coca-Cola 1.5L');
  const [totalSalesClp, setTotalSalesClp] = useState(489500);

  // Timeline Canvas Ref
  const timelineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const donutCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const barRaceCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Points for timeline
  const [timelineData, setTimelineData] = useState([
    { time: '12:00', val: 24000 },
    { time: '12:05', val: 32000 },
    { time: '12:10', val: 19000 },
    { time: '12:15', val: 45000 },
    { time: '12:20', val: 38000 },
    { time: '12:25', val: 56000 },
    { time: '12:30', val: 42000 },
    { time: '12:35', val: 68000 },
    { time: '12:40', val: 51000 },
    { time: '12:45', val: 74000 },
    { time: 'Ahora', val: 82000 }
  ]);

  // Brand share distribution
  const [brands, setBrands] = useState([
    { name: 'CCU Gaseosas', share: 0.42, color: '#06b6d4' },
    { name: 'Coca-Cola Andina', share: 0.35, color: '#ef4444' },
    { name: 'Cachantún Aguas', share: 0.12, color: '#3b82f6' },
    { name: 'Score Energy', share: 0.07, color: '#f59e0b' },
    { name: 'Licores & Abarrotes', share: 0.04, color: '#a855f7' }
  ]);

  // Top 5 bar race items
  const [topItems, setTopItems] = useState([
    { name: 'Cachantún 1.6L Gas', units: 124, rev: 678960 },
    { name: 'Cachantún 500ml Gas', units: 107, rev: 496000 },
    { name: 'Coca Cola 1.5L Original', units: 94, rev: 491280 },
    { name: 'Score 473ml Energy', units: 77, rev: 503580 },
    { name: 'Corona 330ml Pack 6', units: 68, rev: 369840 }
  ]);

  // Trigger simulated sale
  const handleAddSale = () => {
    const randomProduct = REAL_INVENTORY_PRODUCTS[Math.floor(Math.random() * REAL_INVENTORY_PRODUCTS.length)] || {
      name: 'Coca Cola 1.5L',
      price: 2500
    };
    const qty = Math.floor(1 + Math.random() * 3);
    const amount = randomProduct.price * qty;

    setLastSaleAmount(amount);
    setLastSaleProduct(`${randomProduct.name} x${qty}`);
    setTotalSalesClp((prev) => prev + amount);
    setSalesVelocity(Math.round(amount * 1.8 + Math.random() * 2000));

    // Append to timeline
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    setTimelineData((prev) => {
      const next = [...prev.slice(1), { time: timeStr, val: amount * 2 + Math.round(Math.random() * 8000) }];
      return next;
    });

    // Update bar race
    setTopItems((prev) => {
      return prev.map((item, idx) => {
        if (idx === Math.floor(Math.random() * 2)) {
          return { ...item, units: item.units + qty, rev: item.rev + amount };
        }
        return item;
      }).sort((a, b) => b.units - a.units);
    });
  };

  // Auto stream effect
  useEffect(() => {
    let timer: any;
    if (autoStream) {
      timer = setInterval(() => {
        handleAddSale();
      }, 2500);
    }
    return () => clearInterval(timer);
  }, [autoStream]);

  // Draw 1: Timeline Curve
  useEffect(() => {
    const canvas = timelineCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const maxVal = Math.max(...timelineData.map((d) => d.val), 50000);
    const pad = 30;

    // Draw grid
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const y = pad + ((h - pad * 2) * i) / 3;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();
    }

    // Draw Area
    ctx.beginPath();
    ctx.moveTo(pad, h - pad);
    timelineData.forEach((d, idx) => {
      const x = pad + ((w - pad * 2) * idx) / (timelineData.length - 1);
      const y = h - pad - (d.val / maxVal) * (h - pad * 2);
      ctx.lineTo(x, y);
    });
    ctx.lineTo(w - pad, h - pad);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, pad, 0, h - pad);
    grad.addColorStop(0, 'rgba(6, 182, 212, 0.45)');
    grad.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Draw Line
    ctx.beginPath();
    timelineData.forEach((d, idx) => {
      const x = pad + ((w - pad * 2) * idx) / (timelineData.length - 1);
      const y = h - pad - (d.val / maxVal) * (h - pad * 2);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pulse dot at the end
    const lastX = w - pad;
    const lastY = h - pad - (timelineData[timelineData.length - 1].val / maxVal) * (h - pad * 2);
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(lastX, lastY, 5, 0, Math.PI * 2);
    ctx.fill();

  }, [timelineData]);

  // Draw 2: Brand Donut
  useEffect(() => {
    const canvas = donutCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.4;
    const cy = h * 0.5;
    const outerR = 90;
    const innerR = 56;

    let start = 0;
    brands.forEach((b) => {
      const angle = b.share * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, start, start + angle);
      ctx.arc(cx, cy, innerR, start + angle, start, true);
      ctx.closePath();
      ctx.fillStyle = b.color;
      ctx.fill();
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 2;
      ctx.stroke();
      start += angle;
    });

    // Center text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`$${Math.round(totalSalesClp).toLocaleString('es-CL')}`, cx, cy);
    ctx.fillStyle = '#a855f7';
    ctx.font = '8px sans-serif';
    ctx.fillText('TOTAL HOY', cx, cy + 12);

    // Legend
    brands.forEach((b, idx) => {
      const ly = 40 + idx * 36;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(w * 0.72, ly, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(b.name, w * 0.76, ly + 2);
      ctx.fillStyle = b.color;
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`${(b.share * 100).toFixed(1)}%`, w * 0.76, ly + 14);
    });

  }, [brands, totalSalesClp]);

  // Draw 3: Bar Race
  useEffect(() => {
    const canvas = barRaceCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const maxUnits = Math.max(...topItems.map((i) => i.units), 10);
    const startY = 24;
    const spacing = 44;
    const maxBarW = w * 0.5;

    topItems.forEach((item, idx) => {
      const by = startY + idx * spacing;

      // Rank
      ctx.fillStyle = idx === 0 ? '#f59e0b' : '#334155';
      ctx.fillRect(10, by, 22, 22);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`#${idx + 1}`, 21, by + 15);

      // Name
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.name.slice(0, 14), 38, by + 15);

      // Bar Track
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(115, by + 2, maxBarW, 18);

      // Bar Fill
      const fillW = Math.max(10, (item.units / maxUnits) * maxBarW);
      ctx.fillStyle = idx === 0 ? '#f59e0b' : (idx === 1 ? '#06b6d4' : '#8b5cf6');
      ctx.fillRect(115, by + 2, fillW, 18);

      // Units
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`${item.units} un.`, 120 + maxBarW + 6, by + 15);
    });

  }, [topItems]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 p-6 rounded-3xl border border-purple-900/50 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
            <BarChart2 className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-white">Business Intelligence & Reportes</h1>
            <p className="text-purple-300 text-xs">Rotación de Productos • Telemetría B2B • Monitoreo en Vivo</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleAddSale}
            className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-emerald-500/20 active:scale-95"
          >
            <Zap className="w-4 h-4 text-amber-300" />
            <span>Venta Rápida (+1 Boleta)</span>
          </button>

          <button
            onClick={() => setAutoStream(!autoStream)}
            className={`px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 border transition-all ${
              autoStream ? 'bg-cyan-600 text-white border-cyan-400 shadow-md shadow-cyan-500/30' : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            {autoStream ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-cyan-400" />}
            <span>{autoStream ? 'Flujo: ON' : 'Flujo: OFF'}</span>
          </button>
        </div>
      </div>

      {/* 3 DYNAMIC CHARTS CONTAINER */}
      <div className="bg-slate-900 p-6 rounded-3xl border border-purple-500/30 shadow-2xl space-y-6">
        
        {/* Live HUD Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Velocidad Actual</div>
            <div className="text-lg font-black text-cyan-400 font-mono mt-0.5">${salesVelocity.toLocaleString('es-CL')} / min</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Última Venta</div>
            <div className="text-lg font-black text-emerald-400 font-mono mt-0.5">+${lastSaleAmount.toLocaleString('es-CL')} CLP</div>
            <div className="text-[10px] text-slate-400 truncate">{lastSaleProduct}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Marca Líder</div>
            <div className="text-lg font-black text-white truncate mt-0.5">CCU Gaseosas</div>
            <div className="text-[10px] text-cyan-400">42.0% participación</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Top Rotación</div>
            <div className="text-lg font-black text-amber-300 truncate mt-0.5">Cachantún 1.6L</div>
            <div className="text-[10px] text-slate-400">124 un. vendidas</div>
          </div>
        </div>

        {/* 3 Interactive Canvas Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Chart 1 */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>1. Curva de Facturación en Vivo</span>
              </h3>
              <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-cyan-500/20 text-cyan-300">STREAM</span>
            </div>
            <div className="w-full aspect-[4/3] flex items-center justify-center">
              <canvas ref={timelineCanvasRef} width={420} height={240} className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Chart 2 */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <PieChart className="w-4 h-4 text-purple-400" />
                <span>2. Cuota de Mercado por Marcas</span>
              </h3>
              <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-purple-500/20 text-purple-300">DONUT</span>
            </div>
            <div className="w-full aspect-[4/3] flex items-center justify-center">
              <canvas ref={donutCanvasRef} width={420} height={240} className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Chart 3 */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>3. Carrera de Productos en Rotación</span>
              </h3>
              <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-amber-500/20 text-amber-300">BAR RACE</span>
            </div>
            <div className="w-full aspect-[4/3] flex items-center justify-center">
              <canvas ref={barRaceCanvasRef} width={420} height={240} className="w-full h-full object-contain" />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
