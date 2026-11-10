'use client';

import React, { useState } from 'react';
import { 
  Users, 
  Crown, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  Search, 
  Plus, 
  TrendingUp, 
  MessageCircle,
  Award
} from 'lucide-react';
import { INITIAL_CUSTOMERS } from '../../lib/mockData';
import { Customer } from '../../types';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<string>('ALL');

  const segments = ['ALL', 'VIP', 'Frecuente', 'Ocasional', 'Inactivo'];

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.rut.includes(searchQuery) ||
      c.phone.includes(searchQuery);

    const matchesSegment = selectedSegment === 'ALL' || c.segment === selectedSegment;
    return matchesSearch && matchesSegment;
  });

  const getSegmentBadge = (segment: Customer['segment']) => {
    switch (segment) {
      case 'VIP':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Frecuente':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Ocasional':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'Inactivo':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-white">Gestión de Clientes & CRM</h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800">
              Segmentación RFM Automática
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Fidelización inteligente basada en frecuencia, recencia y volumen de compra por RUT.
          </p>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-lg shadow-cyan-500/20">
          <Plus className="w-4 h-4" />
          <span>Nuevo Cliente (RUT)</span>
        </button>
      </div>

      {/* RFM Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Clientes VIP', count: 42, color: 'text-amber-400', spend: '$12.4M CLP' },
          { label: 'Clientes Frecuentes', count: 184, color: 'text-emerald-400', spend: '$24.8M CLP' },
          { label: 'Clientes Ocasionales', count: 320, color: 'text-blue-400', spend: '$8.2M CLP' },
          { label: 'En Riesgo / Inactivos', count: 38, color: 'text-red-400', spend: 'Sin compras 20d+' },
        ].map((s) => (
          <div key={s.label} className="bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 font-semibold">{s.label}</div>
            <div className={`text-2xl font-black ${s.color} mt-1`}>{s.count}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">{s.spend}</div>
          </div>
        ))}
      </div>

      {/* Search & Segment Filters */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          
          <div className="relative sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por RUT o Nombre..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex space-x-1.5 overflow-x-auto">
            {segments.map((seg) => (
              <button
                key={seg}
                onClick={() => setSelectedSegment(seg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedSegment === seg
                    ? 'bg-cyan-500 text-white shadow'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {seg === 'ALL' ? 'Todos los Clientes' : seg}
              </button>
            ))}
          </div>

        </div>

        {/* Customer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCustomers.map((cust) => (
            <div 
              key={cust.id}
              className="p-5 rounded-xl bg-slate-950 border border-slate-800/90 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60">
                      {cust.rut}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${getSegmentBadge(cust.segment)}`}>
                      {cust.segment}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">{cust.ordersCount} compras</span>
                </div>

                <h3 className="text-sm font-bold text-white mb-2">{cust.name}</h3>

                <div className="space-y-1 text-xs text-slate-400 mb-4">
                  <div className="flex items-center">
                    <Phone className="w-3.5 h-3.5 mr-2 text-slate-500" />
                    <span>{cust.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-3.5 h-3.5 mr-2 text-slate-500" />
                    <span>{cust.email}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-2 text-slate-500" />
                    <span className="truncate">{cust.address}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Gasto Acumulado</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">
                    ${cust.totalSpent.toLocaleString('es-CL')}
                  </div>
                </div>

                <a
                  href={`https://wa.me/${cust.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(cust.name)}%2C%20tenemos%20una%20promoci%C3%B3n%20especial%20en%20WebPos%20para%20ti`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
