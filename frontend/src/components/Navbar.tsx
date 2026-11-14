'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Store, 
  ShoppingCart, 
  BarChart3, 
  Package, 
  Users, 
  Sparkles, 
  Database, 
  ShieldCheck, 
  ChevronDown,
  Layers,
  Palette,
  BarChart2
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [selectedStore, setSelectedStore] = useState('Botillería El Trébol (Providencia)');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const stores = [
    { name: 'Botillería El Trébol (Providencia)', type: 'Botillería', rut: '76.192.834-5' },
    { name: 'Minimarket Don Pepe (Ñuñoa)', type: 'Minimarket', rut: '77.301.992-1' },
    { name: 'Ferretería El Martillo (Santiago Centro)', type: 'Ferretería', rut: '76.554.120-K' },
    { name: 'Farmacia San Juan (Las Condes)', type: 'Farmacia', rut: '76.812.990-2' },
  ];

  const navLinks = [
    { href: '/', label: 'Dashboard', icon: BarChart3 },
    { href: '/pos', label: 'Caja POS', icon: ShoppingCart, highlight: true },
    { href: '/inventory', label: 'Inventario IA', icon: Package },
    { href: '/reports', label: 'Reportes & BI', icon: BarChart2, badge: 'Live BI' },
    { href: '/customers', label: 'Clientes CRM', icon: Users },
    { href: '/datalake', label: 'Data Lake Nacional', icon: Database, badge: 'B2B Intel' },
    { href: '/copilot', label: 'Copilot IA', icon: Sparkles, badge: 'GPT' },
    { href: '/creative-studio', label: 'Studio Creativo IA', icon: Palette, badge: 'Diseño' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Tenant Selector */}
          <div className="flex items-center space-x-6">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Store className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white">
                  WebPos <span className="text-cyan-400">AI</span>
                </span>
                <span className="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] uppercase font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800 rounded">
                  SaaS Chile
                </span>
              </div>
            </Link>

            {/* Tenant / Store Switcher dropdown */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-medium max-w-[190px] truncate">{selectedStore}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-72 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase text-slate-400">
                    Cambiar Sucursal / Negocio
                  </div>
                  {stores.map((s) => (
                    <button
                      key={s.rut}
                      onClick={() => {
                        setSelectedStore(s.name);
                        setDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs hover:bg-slate-700/60 transition-colors flex flex-col"
                    >
                      <span className="font-medium text-slate-100">{s.name}</span>
                      <span className="text-[10px] text-cyan-400">{s.type} • RUT: {s.rut}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    link.highlight
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-md shadow-emerald-500/20 hover:brightness-110'
                      : isActive
                      ? 'bg-slate-800 text-cyan-400 border border-slate-700'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${link.highlight ? 'text-white' : isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Header Status Badges */}
          <div className="flex items-center space-x-3">
            {/* Quick Excel Onboarding Button */}
            <Link
              href="/inventory"
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold shadow-md shadow-amber-500/20 flex items-center space-x-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cargar Excel (Auto-Configurar)</span>
              <span className="sm:hidden">Excel</span>
            </Link>

            {/* Live Data Lake Telemetry Indicator */}
            <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-800/80 text-[11px] text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-medium">Data Lake: 100K Scans/hr</span>
            </div>

            {/* Cashier / User Profile Badge */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-cyan-400">
                DV
              </div>
              <div className="hidden md:block text-left text-xs leading-tight">
                <div className="font-semibold text-slate-100">Diego Vergara</div>
                <div className="text-[10px] text-slate-400 flex items-center">
                  <ShieldCheck className="w-3 h-3 text-emerald-400 mr-0.5 inline" />
                  Dueño ($20k/mes)
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
