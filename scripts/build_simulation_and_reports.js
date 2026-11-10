const fs = require('fs');

const realProducts = JSON.parse(fs.readFileSync('real_inventory_bundle.json', 'utf8'));

console.log(`Loaded ${realProducts.length} products for building simulation & reports.`);

// Generate pre-computed realistic sales simulation history for all 277 products
const productsJsonString = JSON.stringify(realProducts.map((p, idx) => {
  // Realistic initial weights: CCU, Coca-Cola and Score have high sales
  let simulatedSales30d = 0;
  const nameUp = p.name.toUpperCase();
  const groupUp = (p.rawGroup || '').toUpperCase();

  if (nameUp.includes('CACHANTUN') || nameUp.includes('COCA') || nameUp.includes('SCORE') || nameUp.includes('BILZ') || nameUp.includes('PAP')) {
    simulatedSales30d = Math.floor(45 + Math.random() * 80);
  } else if (nameUp.includes('CORONA') || nameUp.includes('CRISTAL') || nameUp.includes('LAYS') || nameUp.includes('MISTRAL')) {
    simulatedSales30d = Math.floor(25 + Math.random() * 50);
  } else if (p.sellingPrice > 15000) {
    simulatedSales30d = Math.floor(2 + Math.random() * 8); // Expensive liquors: lower units, high ticket
  } else {
    simulatedSales30d = Math.floor(3 + Math.random() * 20);
  }

  // Calculate days remaining based on simulated velocity
  const dailyVelocity = Math.max(0.1, simulatedSales30d / 30);
  const daysRemaining = Math.max(0, Math.floor(p.stockCurrent / dailyVelocity));

  return {
    id: p.id,
    sku: p.sku,
    barcode: p.barcode,
    name: p.name,
    brand: p.brand,
    supplier: p.supplier,
    category: p.category,
    cost: p.costPrice,
    price: p.sellingPrice,
    stock: p.stockCurrent,
    days: daysRemaining,
    tax: p.rawTax,
    salesCount: simulatedSales30d,
    revenueClp: simulatedSales30d * p.sellingPrice
  };
}));

// Build HTML template
const cleanHtml = `<!DOCTYPE html>
<html lang="es" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>WebPos AI — Sistema POS & App Móvil Retail</title>
  
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="WebPos AI">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="theme-color" content="#020617">
  
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              50: '#f0f9ff',
              500: '#0284c7',
              600: '#0369a1',
            }
          }
        }
      }
    };
  </script>
  <script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  
  <style>
    :root {
      --sat: env(safe-area-inset-top);
      --sab: env(safe-area-inset-bottom);
    }
    body {
      padding-top: var(--sat);
      padding-bottom: var(--sab);
      -webkit-tap-highlight-color: transparent;
    }
    .thermal-receipt {
      font-family: 'Courier New', Courier, monospace;
      font-size: 12px;
      line-height: 1.35;
      background-color: #fff;
      color: #000;
      border: 1px dashed #cbd5e1;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #475569; }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-cyan-500 selection:text-white pb-20 lg:pb-0">

  <!-- ==================== TOP NAVIGATION BAR ==================== -->
  <header class="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-md">
    <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-14 sm:h-16">
        
        <!-- Logo -->
        <div class="flex items-center space-x-3">
          <div class="flex items-center space-x-2 cursor-pointer" onclick="switchTab('dashboard')">
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 flex-shrink-0">
              <i data-lucide="store" class="w-4 h-4 sm:w-5 sm:h-5 text-white"></i>
            </div>
            <div>
              <span class="text-lg sm:text-xl font-black tracking-tight text-white">
                WebPos <span class="text-cyan-400">AI</span>
              </span>
              <span class="hidden sm:inline-block ml-1.5 px-1.5 py-0.5 text-[9px] uppercase font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800 rounded">
                Chile
              </span>
            </div>
          </div>

          <div class="hidden md:flex items-center space-x-2 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs">
            <i data-lucide="layers" class="w-3.5 h-3.5 text-cyan-400"></i>
            <span class="font-medium text-slate-200 truncate max-w-[170px]">Botillería El Trébol</span>
            <span class="text-[10px] text-cyan-400 font-mono">76.192.834-5</span>
          </div>
        </div>

        <!-- Desktop Navigation Tabs -->
        <nav class="hidden lg:flex items-center space-x-1">
          <button type="button" onclick="switchTab('dashboard')" id="tab-btn-dashboard" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 bg-slate-800 text-cyan-400 border border-slate-700">
            <i data-lucide="bar-chart-3" class="w-3.5 h-3.5"></i>
            <span>Dashboard</span>
          </button>
          <button type="button" onclick="switchTab('pos')" id="tab-btn-pos" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20 hover:brightness-110">
            <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i>
            <span>Caja POS</span>
          </button>
          <button type="button" onclick="switchTab('inventory')" id="tab-btn-inventory" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="package" class="w-3.5 h-3.5"></i>
            <span>Inventario</span>
          </button>
          <button type="button" onclick="switchTab('reports')" id="tab-btn-reports" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="trending-up" class="w-3.5 h-3.5 text-purple-400"></i>
            <span>Reportes & BI</span>
            <span class="px-1 py-0.2 text-[8px] rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">Analytics</span>
          </button>
          <button type="button" onclick="switchTab('datalake')" id="tab-btn-datalake" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="database" class="w-3.5 h-3.5 text-indigo-400"></i>
            <span>Data Lake</span>
            <span class="px-1 py-0.2 text-[8px] rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">B2B</span>
          </button>
          <button type="button" onclick="switchTab('customers')" id="tab-btn-customers" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="users" class="w-3.5 h-3.5"></i>
            <span>Clientes</span>
          </button>
          <button type="button" onclick="switchTab('copilot')" id="tab-btn-copilot" class="nav-tab px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-cyan-400"></i>
            <span>Copilot</span>
          </button>
        </nav>

        <!-- Right Quick Actions -->
        <div class="flex items-center space-x-2">
          <!-- Simulation Trigger Button -->
          <button type="button" onclick="runSalesSimulation(30)" class="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-purple-500/20 flex items-center space-x-1 transition-all active:scale-95" title="Generar flujo de ventas de prueba">
            <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-300"></i>
            <span class="hidden sm:inline">Simular Ventas</span>
            <span class="sm:hidden text-[10px]">Simular</span>
          </button>

          <button type="button" onclick="openExcelModal()" class="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold shadow-md shadow-amber-500/20 flex items-center space-x-1 transition-all active:scale-95">
            <i data-lucide="upload-cloud" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Cargar Excel</span>
          </button>

          <button type="button" onclick="openMobileCartDrawer()" class="lg:hidden relative p-2 rounded-xl bg-slate-800 text-cyan-400 border border-slate-700">
            <i data-lucide="shopping-cart" class="w-4 h-4"></i>
            <span id="mobile-cart-badge" class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white font-bold text-[9px] flex items-center justify-center hidden">0</span>
          </button>
        </div>

      </div>
    </div>
  </header>

  <!-- ==================== MAIN CONTENT ==================== -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">

    <!-- ==================== 1. DASHBOARD TAB ==================== -->
    <section id="view-dashboard" class="tab-view space-y-4 sm:space-y-6">
      
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-xl sm:text-2xl font-black text-white">Dashboard Ejecutivo</h1>
            <span class="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800">
              Botillería / Minimarket
            </span>
          </div>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">
            Resumen en tiempo real conectado al Data Lake Nacional de Consumo.
          </p>
        </div>

        <div class="flex items-center space-x-2">
          <button type="button" onclick="switchTab('reports')" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs font-bold border border-slate-700 flex items-center space-x-1.5 transition-colors">
            <i data-lucide="bar-chart-2" class="w-4 h-4 text-purple-400"></i>
            <span>Ver Reportes de Ventas</span>
          </button>
          <button type="button" onclick="switchTab('pos')" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center space-x-1.5">
            <i data-lucide="shopping-cart" class="w-4 h-4"></i>
            <span>Caja POS</span>
          </button>
        </div>
      </div>

      <!-- Live KPI Cards -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        
        <div class="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-1.5 sm:mb-2">
            <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider">Ventas Acumuladas</span>
            <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <i data-lucide="trending-up" class="w-3.5 h-3.5 sm:w-4 sm:h-4"></i>
            </div>
          </div>
          <div id="dash-total-sales" class="text-lg sm:text-2xl font-black text-white">$489.500</div>
          <div class="text-[10px] sm:text-xs text-emerald-400 font-semibold mt-0.5">+14.2% vs ayer</div>
        </div>

        <div class="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-1.5 sm:mb-2">
            <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider">Boletas (SII)</span>
            <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <i data-lucide="receipt" class="w-3.5 h-3.5 sm:w-4 sm:h-4"></i>
            </div>
          </div>
          <div id="dash-boletas-count" class="text-lg sm:text-2xl font-black text-white">68 Boletas</div>
          <div class="text-[10px] text-slate-400 mt-0.5">100% transmitidas</div>
        </div>

        <div class="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-1.5 sm:mb-2">
            <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider">Ticket Promedio</span>
            <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
              <i data-lucide="credit-card" class="w-3.5 h-3.5 sm:w-4 sm:h-4"></i>
            </div>
          </div>
          <div id="dash-avg-ticket" class="text-lg sm:text-2xl font-black text-white">$7.198</div>
          <div class="text-[10px] text-purple-400 font-semibold mt-0.5">2.8 ítems/venta</div>
        </div>

        <div class="bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-1.5 sm:mb-2">
            <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider">Utilidad Neta Est.</span>
            <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <i data-lucide="trending-up" class="w-3.5 h-3.5 sm:w-4 sm:h-4"></i>
            </div>
          </div>
          <div id="dash-profit" class="text-lg sm:text-2xl font-black text-cyan-400">$171.325</div>
          <div class="text-[10px] text-slate-400 mt-0.5">Margen: 35.0%</div>
        </div>

        <div class="col-span-2 sm:col-span-1 bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-1.5 sm:mb-2">
            <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider">Catálogo Activo</span>
            <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <i data-lucide="package" class="w-3.5 h-3.5 sm:w-4 sm:h-4"></i>
            </div>
          </div>
          <div id="dash-product-count" class="text-lg sm:text-2xl font-black text-white">277 SKUs</div>
          <div class="text-[10px] text-amber-400 font-semibold mt-0.5">Base Real 2026</div>
        </div>

      </div>

      <!-- Demand Curve & AI Alerts -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        
        <div class="lg:col-span-2 bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <h3 class="text-xs sm:text-sm font-bold text-white flex items-center">
                <i data-lucide="clock" class="w-4 h-4 mr-1.5 text-cyan-400"></i>
                Curva de Venta por Hora (Demanda en Vivo)
              </h3>
              <p class="text-[11px] text-slate-400">Hora peak habitual detectada a las 19:00 hrs</p>
            </div>
            <button type="button" onclick="runSalesSimulation(15)" class="text-[10px] font-bold px-2.5 py-1 bg-cyan-950 text-cyan-400 border border-cyan-800 rounded-lg hover:bg-cyan-900 flex items-center space-x-1">
              <i data-lucide="play" class="w-3 h-3"></i>
              <span>Generar Venta Ahora</span>
            </button>
          </div>

          <div class="h-36 sm:h-44 flex items-end justify-between gap-2 sm:gap-3 pt-3 border-b border-slate-800 pb-2">
            <div class="flex-1 flex flex-col items-center"><div style="height: 25%" class="w-full max-w-[36px] bg-slate-800 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-mono">11h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 45%" class="w-full max-w-[36px] bg-slate-800 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-mono">13h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 35%" class="w-full max-w-[36px] bg-slate-800 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-mono">15h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 60%" class="w-full max-w-[36px] bg-slate-800 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-mono">17h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 100%" class="w-full max-w-[36px] bg-gradient-to-t from-cyan-600 to-cyan-400 shadow-lg shadow-cyan-500/30 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-cyan-400 font-bold mt-1 font-mono">19h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 85%" class="w-full max-w-[36px] bg-cyan-600 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-mono">21h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 40%" class="w-full max-w-[36px] bg-slate-800 rounded-t"></div><span class="text-[9px] sm:text-[10px] text-slate-400 mt-1 font-mono">23h</span></div>
          </div>
          <div class="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>Apertura: 09h</span>
            <span class="text-cyan-400 font-bold">Peak: 19h ($112k)</span>
            <span>Cierre: 00h</span>
          </div>
        </div>

        <!-- AI Inventory Predictions Card -->
        <div class="bg-gradient-to-br from-slate-900 to-cyan-950/40 p-4 sm:p-6 rounded-2xl border border-cyan-900/40 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-2">
                <i data-lucide="sparkles" class="w-4 h-4 text-cyan-400"></i>
                <h3 class="text-xs sm:text-sm font-bold text-white">IA Predictiva de Stock</h3>
              </div>
              <span class="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">Alertas en Vivo</span>
            </div>

            <div id="dash-ai-alerts-container" class="space-y-2">
              <div class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
                <div class="flex justify-between font-bold text-slate-200 text-[11px]">
                  <span>Papas Lays Clásicas 250g</span>
                  <span class="text-red-400 font-bold">¡Agotado (0 un.)!</span>
                </div>
                <p class="text-[10px] text-slate-400 mt-0.5">Pérdida est. de $6.180/día. Pedir a Evercrisp.</p>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
                <div class="flex justify-between font-bold text-slate-200 text-[11px]">
                  <span>Cerveza Corona Pack 6</span>
                  <span class="text-amber-300 font-bold">Quedan 2 días (4 un.)</span>
                </div>
                <p class="text-[10px] text-slate-400 mt-0.5">Riesgo de quiebre este viernes. Reordenar hoy.</p>
              </div>
            </div>
          </div>

          <button type="button" onclick="switchTab('reports')" class="w-full mt-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold transition-colors">
            Ver Reporte Completo de Quiebres →
          </button>
        </div>

      </div>

    </section>

    <!-- ==================== 2. POS CASHIER TAB ==================== -->
    <section id="view-pos" class="tab-view hidden space-y-3 sm:space-y-4">
      
      <div class="flex flex-col lg:flex-row gap-3 sm:gap-4 lg:h-[calc(100vh-8.5rem)]">
        
        <!-- LEFT: Catalog & Barcode Scanner -->
        <div class="flex-1 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-3 sm:p-4 overflow-hidden">
          
          <div class="flex gap-2 mb-2 sm:mb-3">
            <div class="relative flex-1">
              <i data-lucide="search" class="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input 
                id="barcode-scan-input" 
                oninput="searchPos(this.value)" 
                onkeydown="handleBarcodeKey(event)" 
                type="text" 
                placeholder="Buscar por nombre, SKU o código de barra..." 
                class="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm sm:text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
              />
            </div>
          </div>

          <!-- Category filter buttons -->
          <div class="flex space-x-1.5 sm:space-x-2 overflow-x-auto pb-2 scrollbar-none mb-2">
            <button type="button" onclick="filterPosCat('ALL')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-white shadow whitespace-nowrap">Todos</button>
            <button type="button" onclick="filterPosCat('Gaseosas & Refrescos')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Gaseosas & CCU</button>
            <button type="button" onclick="filterPosCat('Aguas & Minerales')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Aguas Cachantún</button>
            <button type="button" onclick="filterPosCat('Bebidas Energéticas')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Energéticas Score</button>
            <button type="button" onclick="filterPosCat('Licores y Destilados')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Licores</button>
            <button type="button" onclick="filterPosCat('Abarrotes y Alimentos')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Abarrotes</button>
          </div>

          <!-- Product Touch Grid -->
          <div id="pos-product-grid" class="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 pr-1 max-h-[60vh] lg:max-h-none"></div>
        </div>

        <!-- RIGHT: Desktop Shopping Cart -->
        <div class="hidden lg:flex w-96 flex-col bg-slate-900 rounded-2xl border border-slate-800 p-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 class="text-sm font-bold text-white flex items-center">
                <i data-lucide="receipt" class="w-4 h-4 mr-1.5 text-cyan-400"></i>
                Ticket de Venta
              </h3>
              <span id="cart-item-count" class="text-[11px] text-slate-400">0 ítems</span>
            </div>
            <button type="button" onclick="clearCart()" class="text-[11px] text-red-400 hover:text-red-300 font-semibold">Vaciar</button>
          </div>

          <div id="cart-items-container" class="flex-1 overflow-y-auto divide-y divide-slate-800/80 my-2 pr-1">
            <div class="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12">
              <i data-lucide="barcode" class="w-10 h-10 mb-2 stroke-1 text-slate-600"></i>
              <p class="text-xs">Haz clic en un producto para agregarlo al carrito.</p>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-800 space-y-1 text-xs">
            <div class="flex justify-between text-slate-400">
              <span>Subtotal Neto</span>
              <span id="cart-subtotal-neto" class="font-mono">$0</span>
            </div>
            <div class="flex justify-between text-slate-400">
              <span>IVA (19% SII)</span>
              <span id="cart-iva" class="font-mono">$0</span>
            </div>
            <div class="flex justify-between items-baseline pt-2 border-t border-slate-800 text-white">
              <span class="text-sm font-bold">TOTAL</span>
              <span id="cart-total" class="text-2xl font-black text-cyan-400 font-mono">$0</span>
            </div>
          </div>

          <button type="button" onclick="openPaymentModal()" id="btn-cobrar" disabled class="w-full mt-4 py-3 rounded-xl font-black text-sm flex items-center justify-center space-x-2 bg-slate-800 text-slate-500 cursor-not-allowed transition-all">
            <span>Cobrar Venta</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>

      </div>

      <!-- Mobile Floating Checkout Bar -->
      <div id="mobile-floating-cart-bar" class="lg:hidden fixed bottom-16 left-3 right-3 z-30 hidden">
        <div class="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-3 rounded-2xl shadow-2xl flex items-center justify-between border border-emerald-400/40">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-bold text-xs">
              <span id="mobile-floating-qty">0</span>
            </div>
            <div>
              <div class="text-[10px] text-emerald-100 uppercase font-semibold">Total a Cobrar</div>
              <div id="mobile-floating-total" class="text-base font-black font-mono leading-none">$0</div>
            </div>
          </div>
          <button type="button" onclick="openMobileCartDrawer()" class="px-4 py-2 bg-white text-emerald-900 rounded-xl font-bold text-xs flex items-center space-x-1 shadow">
            <span>Ver Ticket & Cobrar</span>
            <i data-lucide="chevron-up" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

    </section>

    <!-- ==================== 3. INVENTORY TAB (CRUD) ==================== -->
    <section id="view-inventory" class="tab-view hidden space-y-4 sm:space-y-6">
      <div class="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800">
        
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <h2 class="text-lg sm:text-xl font-black text-white flex items-center">
              <i data-lucide="package" class="w-5 h-5 mr-2 text-cyan-400"></i>
              Gestión de Inventario & Productos
            </h2>
            <p class="text-xs text-slate-400">Agrega nuevos productos, edita precios, modifica stock o elimina ítems.</p>
          </div>
          
          <div class="flex flex-wrap items-center gap-2">
            <button 
              type="button" 
              onclick="openProductModal()" 
              class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-cyan-500/20 flex items-center space-x-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <i data-lucide="plus-circle" class="w-4 h-4"></i>
              <span>+ Nuevo Producto</span>
            </button>

            <button 
              type="button" 
              onclick="openExcelModal()" 
              class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold shadow flex items-center space-x-1.5 transition-colors"
            >
              <i data-lucide="upload-cloud" class="w-4 h-4 text-amber-400"></i>
              <span class="hidden sm:inline">Cargar Excel</span>
            </button>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="flex flex-col sm:flex-row gap-2.5 mb-4">
          <div class="relative flex-1">
            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
            <input 
              id="inventory-search-input" 
              oninput="searchInventory(this.value)" 
              type="text" 
              placeholder="Buscar producto por nombre, SKU o código de barra..." 
              class="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
            />
          </div>

          <div class="flex items-center space-x-2 text-xs text-slate-400 pl-1">
            <span id="inventory-count-badge" class="font-bold text-cyan-400 font-mono">277 productos</span>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th class="py-2.5 sm:py-3 font-semibold">SKU / Barcode</th>
                <th class="py-2.5 sm:py-3 font-semibold">Producto & Marca</th>
                <th class="hidden sm:table-cell py-2.5 sm:py-3 font-semibold">Proveedor</th>
                <th class="py-2.5 sm:py-3 font-semibold text-center">Stock</th>
                <th class="py-2.5 sm:py-3 font-semibold text-center">Autonomía</th>
                <th class="py-2.5 sm:py-3 font-semibold text-right">Precio Venta</th>
                <th class="hidden md:table-cell py-2.5 sm:py-3 font-semibold text-right">Margen</th>
                <th class="py-2.5 sm:py-3 font-semibold text-center">Acciones</th>
              </tr>
            </thead>
            <tbody id="inventory-table-body" class="divide-y divide-slate-800/60"></tbody>
          </table>
        </div>

      </div>
    </section>

    <!-- ==================== 4. NUEVO: REPORTES & BUSINESS INTELLIGENCE TAB ==================== -->
    <section id="view-reports" class="tab-view hidden space-y-4 sm:space-y-6">
      
      <!-- Reports Header with Simulator controls -->
      <div class="bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 p-4 sm:p-6 rounded-2xl border border-purple-900/50 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center space-x-2">
            <div class="p-2 rounded-xl bg-purple-500/20 text-purple-400">
              <i data-lucide="bar-chart-2" class="w-6 h-6"></i>
            </div>
            <div>
              <h2 class="text-xl sm:text-2xl font-black text-white">Business Intelligence & Reportes</h2>
              <span class="text-purple-300 text-xs">Análisis dual para Dueños de Negocio y Fabricantes de Consumo</span>
            </div>
          </div>
        </div>

        <!-- Simulation and Export Buttons -->
        <div class="flex flex-wrap items-center gap-2">
          <button 
            type="button" 
            onclick="runSalesSimulation(50)" 
            class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/25 flex items-center space-x-2 transition-transform active:scale-95"
          >
            <i data-lucide="zap" class="w-4 h-4 text-amber-300"></i>
            <span>Simular +50 Ventas en Vivo</span>
          </button>
          
          <button 
            type="button" 
            onclick="exportReportsToExcel()" 
            class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 font-bold text-xs flex items-center space-x-1.5 transition-colors"
          >
            <i data-lucide="file-spreadsheet" class="w-4 h-4"></i>
            <span>Exportar Excel</span>
          </button>
        </div>
      </div>

      <!-- SECTION 1: REPORTES PARA EL DUEÑO DEL NEGOCIO (RETAILER) -->
      <div class="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h3 class="text-base font-bold text-white flex items-center">
              <i data-lucide="store" class="w-4 h-4 mr-2 text-cyan-400"></i>
              Módulo Dueño: Desempeño y Rotación de Productos
            </h3>
            <p class="text-xs text-slate-400">Detecta tus productos estrella, los de baja rotación ("huesos") y riesgos de quiebre.</p>
          </div>

          <!-- Report Selector Pills -->
          <div class="flex space-x-1.5 overflow-x-auto pb-1">
            <button type="button" onclick="filterReportTable('TOP_SELLERS')" id="rep-pill-TOP_SELLERS" class="rep-pill px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-white shadow whitespace-nowrap">🔥 Más Vendidos</button>
            <button type="button" onclick="filterReportTable('LEAST_SELLERS')" id="rep-pill-LEAST_SELLERS" class="rep-pill px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-400 hover:text-white whitespace-nowrap">📉 Menos Vendidos (Huesos)</button>
            <button type="button" onclick="filterReportTable('STOCKOUT_RISK')" id="rep-pill-STOCKOUT_RISK" class="rep-pill px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-400 hover:text-white whitespace-nowrap">⚠️ Próximos a Agotar</button>
            <button type="button" onclick="filterReportTable('HIGH_MARGIN')" id="rep-pill-HIGH_MARGIN" class="rep-pill px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-400 hover:text-white whitespace-nowrap">💰 Mayor Margen</button>
          </div>
        </div>

        <!-- Dynamic Product Report Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th class="py-3 font-semibold">Ranking / Producto</th>
                <th class="py-3 font-semibold">Marca & Familia</th>
                <th class="py-3 font-semibold text-center">Unidades Vendidas</th>
                <th class="py-3 font-semibold text-right">Facturación ($ CLP)</th>
                <th class="py-3 font-semibold text-right">Margen</th>
                <th class="py-3 font-semibold text-center">Stock Actual</th>
                <th class="py-3 font-semibold text-center">Diagnóstico IA & Acción</th>
              </tr>
            </thead>
            <tbody id="report-table-body" class="divide-y divide-slate-800/60"></tbody>
          </table>
        </div>
      </div>

      <!-- SECTION 2: REPORTES PARA FABRICANTES DE PRODUCTOS (FMCG B2B) -->
      <div class="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h3 class="text-base font-bold text-white flex items-center">
              <i data-lucide="building-2" class="w-4 h-4 mr-2 text-indigo-400"></i>
              Módulo Fabricantes (B2B): Marcas Más Consumidas & Sell-Out
            </h3>
            <p class="text-xs text-slate-400">Telemetría de consumo para CCU, Coca-Cola Andina, Score Energy y distribuidoras.</p>
          </div>

          <!-- Brand filter dropdown -->
          <div class="flex items-center space-x-2">
            <span class="text-xs text-slate-400">Filtrar Fabricante:</span>
            <select id="manufacturer-select" onchange="renderManufacturerReport()" class="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500">
              <option value="ALL">Todas las Marcas</option>
              <option value="CCU">CCU Chile (Cachantún, Cristal, Bilz, Pap)</option>
              <option value="Coca-Cola">Coca-Cola Andina / Embonor</option>
              <option value="Score">Score Energy & Energéticas</option>
              <option value="Licores">Licores & Destilados (Mistral, Whiskies)</option>
            </select>
          </div>
        </div>

        <!-- Manufacturer KPI Cards Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-semibold">Participación de Mercado</div>
            <div id="mfg-market-share" class="text-xl font-black text-cyan-400 font-mono mt-1">42.8%</div>
            <div class="text-[10px] text-emerald-400 font-semibold mt-0.5">Líder en volumen sell-out</div>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-semibold">Penetración en Boletas</div>
            <div id="mfg-penetration" class="text-xl font-black text-white font-mono mt-1">58.4%</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Presente en 6 de cada 10 ventas</div>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-semibold">Quiebre en Góndola (OOS)</div>
            <div id="mfg-oos-rate" class="text-xl font-black text-amber-400 font-mono mt-1">4.2%</div>
            <div class="text-[10px] text-amber-300 font-semibold mt-0.5">Alerta para camión de reposición</div>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-semibold">Ticket Promedio con Marca</div>
            <div id="mfg-avg-ticket" class="text-xl font-black text-purple-400 font-mono mt-1">$9.840</div>
            <div class="text-[10px] text-purple-300 font-semibold mt-0.5">+36% vs ticket sin la marca</div>
          </div>
        </div>

        <!-- Brand Sell-Out Breakdown Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th class="py-2.5 font-semibold">SKU / Producto del Fabricante</th>
                <th class="py-2.5 font-semibold text-center">Unidades Sell-Out</th>
                <th class="py-2.5 font-semibold text-right">Facturación Total</th>
                <th class="py-2.5 font-semibold text-center">Stock en Góndola</th>
                <th class="py-2.5 font-semibold text-center">Estado de Reposición</th>
              </tr>
            </thead>
            <tbody id="mfg-table-body" class="divide-y divide-slate-800/60"></tbody>
          </table>
        </div>
      </div>

    </section>

    <!-- ==================== 5. DATA LAKE B2B TAB ==================== -->
    <section id="view-datalake" class="tab-view hidden space-y-4 sm:space-y-6">
      <div class="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-4 sm:p-6 rounded-2xl border border-indigo-900/50 shadow-2xl">
        <div class="flex items-center space-x-2">
          <i data-lucide="database" class="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400"></i>
          <h2 class="text-xl sm:text-2xl font-black text-white">Data Lake Nacional</h2>
          <span class="px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            B2B Telemetry
          </span>
        </div>
        <p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl">
          Monetización de telemetría sell-out para marcas de consumo masivo (CCU, Andina, Nestlé, CPG).
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div class="lg:col-span-2 bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800">
          <h3 class="text-xs sm:text-sm font-bold text-white mb-3 sm:mb-4 flex items-center">
            <i data-lucide="bar-chart-4" class="w-4 h-4 mr-2 text-cyan-400"></i>
            Radar de Cuota de Mercado Nacional
          </h3>
          <div class="space-y-3">
            <div class="p-3 sm:p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div class="flex justify-between font-bold text-xs mb-1">
                <span class="text-white">Coca-Cola (Andina / Embonor)</span>
                <span class="text-cyan-400">54.2% Share</span>
              </div>
              <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div style="width: 54.2%" class="bg-cyan-400 h-full"></div>
              </div>
            </div>
            <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div class="flex justify-between font-bold text-xs mb-1">
                <span class="text-white">CCU Chile (Cristal, Heineken, Mistral)</span>
                <span class="text-cyan-400">46.8% Share</span>
              </div>
              <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div style="width: 46.8%" class="bg-blue-500 h-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 class="text-xs sm:text-sm font-bold text-white mb-2 flex items-center">
              <i data-lucide="shield-check" class="w-4 h-4 mr-2 text-emerald-400"></i>
              Privacidad y Monetización
            </h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Cumplimiento con la Ley 21.096 de Chile. Los datos fluyen sin RUTs ni identidades de comercios individuales.
            </p>
          </div>
          <button type="button" onclick="alert('Solicitud enviada para suscripción Enterprise B2B.')" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs mt-4">
            Contratar Acceso API ($5,000 USD/mes)
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== 6. CUSTOMERS CRM TAB ==================== -->
    <section id="view-customers" class="tab-view hidden space-y-4 sm:space-y-6">
      <div class="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800">
        <h2 class="text-lg sm:text-xl font-black text-white mb-4 flex items-center">
          <i data-lucide="users" class="w-5 h-5 mr-2 text-cyan-400"></i>
          Clientes & Matriz RFM (VIP / Frecuentes / Inactivos)
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div class="p-3.5 sm:p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <div class="font-bold text-white text-sm">Gonzalo Vergara Tapia</div>
              <div class="text-cyan-400 font-mono">14.821.934-2 • Providencia</div>
              <div class="text-slate-400 mt-1">Gasto: $840.500 CLP (42 compras)</div>
            </div>
            <span class="px-2.5 py-1 rounded-full font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">VIP</span>
          </div>
          <div class="p-3.5 sm:p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <div class="font-bold text-white text-sm">Valentina Silva Castro</div>
              <div class="text-cyan-400 font-mono">16.345.112-K • Ñuñoa</div>
              <div class="text-slate-400 mt-1">Gasto: $420.800 CLP (26 compras)</div>
            </div>
            <span class="px-2.5 py-1 rounded-full font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Frecuente</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 7. COPILOT AI TAB ==================== -->
    <section id="view-copilot" class="tab-view hidden space-y-3 sm:space-y-4">
      <div class="h-[calc(100vh-10rem)] flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-4 sm:p-6">
        <div class="flex items-center space-x-3 pb-3 border-b border-slate-800">
          <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white flex-shrink-0">
            <i data-lucide="sparkles" class="w-4 h-4 sm:w-5 sm:h-5"></i>
          </div>
          <div>
            <h2 class="text-sm sm:text-base font-bold text-white">Copiloto WebPos AI</h2>
            <p class="text-[11px] text-slate-400">Pregúntale en lenguaje natural sobre ventas o stock.</p>
          </div>
        </div>

        <div id="copilot-chat-box" class="flex-1 overflow-y-auto py-3 space-y-3 text-xs">
          <div class="p-3 sm:p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 max-w-xl">
            ¡Hola! Soy tu Copiloto WebPos AI. Puedes hacerme preguntas como:
            <ul class="list-disc pl-4 mt-2 space-y-1 text-cyan-300">
              <li>¿Cuál fue mi producto más vendido esta semana?</li>
              <li>¿Qué productos debería comprar para el próximo mes?</li>
              <li>¿Qué marca está creciendo más rápido en mi comuna?</li>
            </ul>
          </div>
        </div>

        <div class="pt-2 border-t border-slate-800 flex gap-2">
          <input id="copilot-input" onkeydown="if(event.key === 'Enter') sendCopilotQuery()" type="text" placeholder="Escribe tu consulta..." class="flex-1 px-3 sm:px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm sm:text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500">
          <button type="button" onclick="sendCopilotQuery()" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs flex items-center space-x-1">
            <span>Enviar</span>
            <i data-lucide="send" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    </section>

  </main>

  <!-- ==================== MOBILE BOTTOM APP NAVIGATION BAR ==================== -->
  <nav class="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 flex justify-around items-center h-16 px-1">
    <button type="button" onclick="switchTab('dashboard')" id="mob-tab-dashboard" class="flex flex-col items-center justify-center flex-1 py-1 text-cyan-400">
      <i data-lucide="bar-chart-3" class="w-5 h-5"></i>
      <span class="text-[10px] mt-1 font-semibold">Inicio</span>
    </button>
    <button type="button" onclick="switchTab('pos')" id="mob-tab-pos" class="flex flex-col items-center justify-center flex-1 py-1 text-slate-400">
      <div class="relative">
        <i data-lucide="shopping-cart" class="w-5 h-5"></i>
        <span id="mob-nav-cart-badge" class="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-emerald-500 text-white font-bold text-[8px] flex items-center justify-center hidden">0</span>
      </div>
      <span class="text-[10px] mt-1 font-semibold">Caja POS</span>
    </button>
    <button type="button" onclick="switchTab('reports')" id="mob-tab-reports" class="flex flex-col items-center justify-center flex-1 py-1 text-slate-400">
      <i data-lucide="trending-up" class="w-5 h-5"></i>
      <span class="text-[10px] mt-1 font-semibold">Reportes</span>
    </button>
    <button type="button" onclick="switchTab('inventory')" id="mob-tab-inventory" class="flex flex-col items-center justify-center flex-1 py-1 text-slate-400">
      <i data-lucide="package" class="w-5 h-5"></i>
      <span class="text-[10px] mt-1 font-semibold">Stock</span>
    </button>
    <button type="button" onclick="switchTab('copilot')" id="mob-tab-copilot" class="flex flex-col items-center justify-center flex-1 py-1 text-slate-400">
      <i data-lucide="sparkles" class="w-5 h-5"></i>
      <span class="text-[10px] mt-1 font-semibold">Copilot</span>
    </button>
  </nav>

  <!-- ==================== MOBILE SLIDE-UP CART DRAWER ==================== -->
  <div id="mobile-cart-drawer" class="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-end justify-center">
    <div class="bg-slate-900 border-t border-slate-700 w-full max-h-[85vh] rounded-t-3xl p-4 flex flex-col shadow-2xl">
      
      <div class="flex items-center justify-between pb-3 border-b border-slate-800">
        <div class="flex items-center space-x-2">
          <i data-lucide="receipt" class="w-4 h-4 text-cyan-400"></i>
          <h3 class="text-sm font-bold text-white">Ticket de Venta Móvil</h3>
          <span id="mobile-drawer-count" class="text-xs text-slate-400">0 ítems</span>
        </div>
        <div class="flex items-center space-x-2">
          <button type="button" onclick="clearCart()" class="text-xs text-red-400 font-semibold px-2 py-1">Vaciar</button>
          <button type="button" onclick="closeMobileCartDrawer()" class="p-1 rounded-lg bg-slate-800 text-slate-300">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <div id="mobile-cart-items-container" class="flex-1 overflow-y-auto divide-y divide-slate-800/80 my-2 pr-1 max-h-[45vh]"></div>

      <div class="pt-3 border-t border-slate-800 space-y-1 text-xs">
        <div class="flex justify-between text-slate-400">
          <span>Subtotal Neto</span>
          <span id="mobile-drawer-neto" class="font-mono">$0</span>
        </div>
        <div class="flex justify-between text-slate-400">
          <span>IVA 19%</span>
          <span id="mobile-drawer-iva" class="font-mono">$0</span>
        </div>
        <div class="flex justify-between items-baseline pt-1 border-t border-slate-800 text-white font-bold">
          <span>TOTAL:</span>
          <span id="mobile-drawer-total" class="text-xl font-black text-cyan-400 font-mono">$0</span>
        </div>
      </div>

      <button type="button" onclick="openPaymentModal()" class="w-full mt-3 py-3 rounded-xl font-black text-sm bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg flex items-center justify-center space-x-2">
        <span>Cobrar e Imprimir Boleta</span>
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </button>

    </div>
  </div>

  <!-- ==================== MODAL: PAYMENT ==================== -->
  <div id="payment-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-2xl w-full max-w-md p-5 sm:p-6 shadow-2xl relative text-xs">
      <button type="button" onclick="closePaymentModal()" class="absolute top-4 right-4 text-slate-400 hover:text-white text-base">✕</button>
      <h3 class="text-sm sm:text-base font-black text-white mb-2">Finalizar Venta & Boleta SII</h3>
      <div class="bg-slate-950 p-3 sm:p-4 rounded-xl border border-slate-800 text-center mb-3">
        <span class="text-slate-400">Total a Pagar</span>
        <div id="modal-pay-total" class="text-2xl font-black text-emerald-400 font-mono mt-1">$0</div>
      </div>
      <div class="space-y-2 mb-4">
        <label class="block text-slate-400 font-medium">Monto Entregado (Efectivo):</label>
        <input id="modal-tendered-input" oninput="calculateChange()" type="number" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono font-bold text-base sm:text-sm">
        <div class="flex justify-between text-slate-300">
          <span>Vuelto al Cliente:</span>
          <span id="modal-change-display" class="font-bold text-emerald-400 font-mono text-base sm:text-sm">$0</span>
        </div>
      </div>
      <button type="button" onclick="confirmSale()" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-xs shadow-lg">
        Emitir Boleta Electrónica (39)
      </button>
    </div>
  </div>

  <!-- ==================== MODAL: THERMAL RECEIPT SLIP ==================== -->
  <div id="receipt-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm p-5 sm:p-6 shadow-2xl relative text-center">
      <h3 class="text-sm font-bold text-white mb-2">¡Boleta Emitida Exitosamente!</h3>
      <div id="thermal-slip-content" class="thermal-receipt p-3 sm:p-4 text-left rounded mb-3 max-h-72 overflow-y-auto"></div>
      <div class="flex gap-2">
        <button type="button" onclick="window.print()" class="flex-1 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold">Imprimir</button>
        <button type="button" onclick="closeReceiptModal()" class="flex-1 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-bold">Nueva Venta</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: CREATE / EDIT PRODUCT (CRUD) ==================== -->
  <div id="product-crud-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-md hidden items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="bg-slate-900 border-t sm:border border-slate-700/80 rounded-t-3xl sm:rounded-2xl w-full max-w-lg p-5 sm:p-6 shadow-2xl relative text-xs max-h-[92vh] overflow-y-auto">
      
      <button type="button" onclick="closeProductModal()" class="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="flex items-center space-x-2.5 mb-3">
        <div class="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
          <i data-lucide="edit-3" class="w-5 h-5"></i>
        </div>
        <div>
          <h3 class="text-base font-black text-white" id="product-modal-title">Editar Producto</h3>
          <p class="text-[11px] text-slate-400">Actualiza los datos, precios y stock en tiempo real.</p>
        </div>
      </div>

      <form id="product-crud-form" onsubmit="saveProductForm(event)" class="space-y-3">
        <input type="hidden" id="crud-product-id" value="">

        <div>
          <label class="block text-slate-300 font-semibold mb-1">Nombre del Producto / Descripción:</label>
          <input 
            id="crud-product-name" 
            type="text" 
            required 
            placeholder="Ej: Cachantún 1.6L Con Gas" 
            class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Código SKU:</label>
            <input 
              id="crud-product-sku" 
              type="text" 
              required 
              placeholder="CATUNSG16-01" 
              class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Código de Barra (EAN):</label>
            <input 
              id="crud-product-barcode" 
              type="text" 
              placeholder="780123456789" 
              class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Categoría / Familia:</label>
            <select 
              id="crud-product-category" 
              class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500"
            >
              <option value="Gaseosas & Refrescos">Gaseosas & Refrescos</option>
              <option value="Aguas & Minerales">Aguas & Minerales</option>
              <option value="Bebidas Energéticas">Bebidas Energéticas</option>
              <option value="Licores y Destilados">Licores y Destilados</option>
              <option value="Abarrotes y Alimentos">Abarrotes y Alimentos</option>
              <option value="General">General / Otros</option>
            </select>
          </div>
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Proveedor / Marca:</label>
            <input 
              id="crud-product-supplier" 
              type="text" 
              placeholder="CCU Chile S.A." 
              class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <div>
            <label class="block text-slate-400 font-semibold mb-1">Precio Costo ($ CLP):</label>
            <input 
              id="crud-product-cost" 
              type="number" 
              min="0" 
              oninput="calcCrudMargin()" 
              required 
              placeholder="3500" 
              class="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono font-bold text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div>
            <label class="block text-slate-400 font-semibold mb-1">Precio Venta ($ CLP):</label>
            <input 
              id="crud-product-price" 
              type="number" 
              min="0" 
              oninput="calcCrudMargin()" 
              required 
              placeholder="5520" 
              class="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-cyan-400 font-mono font-black text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div class="col-span-2 flex justify-between items-center text-[11px] text-slate-400 pt-1 border-t border-slate-800">
            <span>Margen de Ganancia Proyectado:</span>
            <span id="crud-margin-display" class="font-bold text-emerald-400 font-mono">35%</span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Stock Actual (Unidades):</label>
            <input 
              id="crud-product-stock" 
              type="number" 
              min="0" 
              required 
              placeholder="100" 
              class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono font-bold text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Stock Mínimo (Alerta):</label>
            <input 
              id="crud-product-minstock" 
              type="number" 
              min="1" 
              value="15" 
              class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div class="flex space-x-2 pt-2">
          <button 
            type="button" 
            onclick="closeProductModal()" 
            class="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-1.5 transition-transform active:scale-98"
          >
            <i data-lucide="check" class="w-4 h-4"></i>
            <span id="product-modal-submit-text">Guardar Cambios</span>
          </button>
        </div>

      </form>

    </div>
  </div>

  <!-- ==================== MODAL: MAGIC EXCEL AUTO-CONFIGURATOR ==================== -->
  <div id="excel-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-md hidden items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="bg-slate-900 border-t sm:border border-slate-700/80 rounded-t-3xl sm:rounded-3xl w-full max-w-2xl p-5 sm:p-8 shadow-2xl relative text-xs max-h-[90vh] overflow-y-auto">
      
      <button type="button" onclick="closeExcelModal()" class="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="flex items-center space-x-3 mb-2">
        <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30 flex-shrink-0">
          <i data-lucide="sparkles" class="w-5 h-5 sm:w-6 sm:h-6"></i>
        </div>
        <div>
          <h2 class="text-base sm:text-lg font-black text-white">Auto-Configuración Mágica de Negocio</h2>
          <span class="text-amber-400 font-semibold text-xs">Sube tu Excel y el software se configura solo</span>
        </div>
      </div>
      
      <p class="text-slate-300 text-xs mb-4 leading-relaxed">
        Sube cualquier planilla Excel (<span class="font-mono text-cyan-400">.xlsx, .xls</span>) o <span class="font-mono text-cyan-400">.csv</span>: detecta automáticamente productos, precios, impuestos y stock.
      </p>

      <div 
        id="excel-drop-zone"
        onclick="document.getElementById('excel-file-input').click()"
        ondragover="handleExcelDragOver(event)"
        ondragleave="handleExcelDragLeave(event)"
        ondrop="handleExcelDrop(event)"
        class="border-2 border-dashed border-slate-700 hover:border-amber-400 rounded-2xl p-5 sm:p-8 text-center cursor-pointer transition-all bg-slate-950/70 hover:bg-slate-950 flex flex-col items-center justify-center space-y-2 group"
      >
        <div class="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 group-hover:scale-110 flex items-center justify-center transition-transform">
          <i data-lucide="file-spreadsheet" class="w-6 h-6"></i>
        </div>
        <div>
          <div class="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300">
            Toca aquí o arrastra tu archivo Excel
          </div>
          <div class="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
            Compatible con formatos de cualquier software anterior
          </div>
        </div>
        <input 
          id="excel-file-input" 
          type="file" 
          accept=".xlsx, .xls, .csv" 
          onchange="handleExcelFileSelect(event)" 
          class="hidden"
        />
      </div>

      <div class="flex items-center justify-between mt-3 text-slate-400 text-[11px]">
        <span>¿Probar con el archivo real?</span>
        <button 
          type="button"
          onclick="loadDefaultRealInventory()"
          class="text-cyan-400 hover:text-cyan-300 font-semibold underline"
        >
          Cargar "INVENTARIOREAL2026.xlsx" (277 SKUs)
        </button>
      </div>

      <div id="excel-preview-card" class="hidden mt-3 p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <div class="flex items-center justify-between text-xs font-bold text-white">
          <span class="flex items-center text-emerald-400">
            <i data-lucide="check-circle-2" class="w-4 h-4 mr-1"></i>
            Excel Analizado
          </span>
          <span id="preview-total-count" class="font-mono text-cyan-400">0 productos</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] sm:text-[11px]">
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Categorías:</div>
            <div id="preview-cats-count" class="font-bold text-slate-200 mt-0.5">5 familias</div>
          </div>
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Valor Inventario:</div>
            <div id="preview-total-value" class="font-bold text-emerald-400 mt-0.5 font-mono">$0 CLP</div>
          </div>
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Impuestos:</div>
            <div class="font-bold text-cyan-400 mt-0.5">IVA + ILA</div>
          </div>
        </div>

        <button 
          type="button"
          onclick="applyAutoConfiguration()"
          class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-xs shadow-lg flex items-center justify-center space-x-1.5"
        >
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>Auto-Configurar Todo Mi Negocio Ahora</span>
        </button>
      </div>

    </div>
  </div>

  <!-- ==================== JAVASCRIPT ENGINE ==================== -->
  <script>
    var PRODUCTS = ${productsJsonString};
    var cart = [];
    var currentCategory = 'ALL';
    var searchQuery = '';
    var inventorySearchQuery = '';
    var currentReportFilter = 'TOP_SELLERS';
    var parsedExcelData = [];

    // Historical simulated sales tracking
    var simulatedTransactionsCount = 68;
    var simulatedTotalSalesClp = 489500;

    function switchTab(tabId) {
      document.querySelectorAll('.tab-view').forEach(function(el) {
        el.classList.add('hidden');
      });
      var targetView = document.getElementById('view-' + tabId);
      if (targetView) {
        targetView.classList.remove('hidden');
      }

      // Update Desktop Nav
      document.querySelectorAll('.nav-tab').forEach(function(el) {
        el.classList.remove('bg-slate-800', 'text-cyan-400', 'border', 'border-slate-700');
        if (!el.id.includes('pos')) {
          el.classList.add('text-slate-300');
        }
      });
      var activeBtn = document.getElementById('tab-btn-' + tabId);
      if (activeBtn && !tabId.includes('pos')) {
        activeBtn.classList.add('bg-slate-800', 'text-cyan-400', 'border', 'border-slate-700');
      }

      // Update Mobile Bottom Nav
      var mobTabs = ['dashboard', 'pos', 'reports', 'inventory', 'copilot'];
      mobTabs.forEach(function(t) {
        var mobBtn = document.getElementById('mob-tab-' + t);
        if (mobBtn) {
          if (t === tabId) {
            mobBtn.classList.remove('text-slate-400');
            mobBtn.classList.add('text-cyan-400');
          } else {
            mobBtn.classList.remove('text-cyan-400');
            mobBtn.classList.add('text-slate-400');
          }
        }
      });

      if (tabId === 'reports') {
        renderReportTable();
        renderManufacturerReport();
      }

      window.scrollTo(0, 0);
      lucide.createIcons();
    }

    // =========================================================================
    // SALES SIMULATION ENGINE (DEMO MODE & REALISTIC STREAMING)
    // =========================================================================
    function runSalesSimulation(numSales) {
      numSales = numSales || 30;
      var newlyGeneratedTotal = 0;

      for (var s = 0; s < numSales; s++) {
        // Randomly pick 1 to 4 items from the 277 catalog
        var basketSize = Math.floor(1 + Math.random() * 4);
        var basketTotal = 0;

        for (var b = 0; b < basketSize; b++) {
          var randomIdx = Math.floor(Math.random() * PRODUCTS.length);
          var prod = PRODUCTS[randomIdx];
          var qty = Math.floor(1 + Math.random() * 3);

          prod.salesCount = (prod.salesCount || 0) + qty;
          prod.revenueClp = (prod.revenueClp || 0) + (qty * prod.price);
          prod.stock = Math.max(0, prod.stock - qty);
          
          var dailyVel = Math.max(0.1, prod.salesCount / 30);
          prod.days = Math.max(0, Math.floor(prod.stock / dailyVel));

          basketTotal += (qty * prod.price);
        }

        newlyGeneratedTotal += basketTotal;
      }

      simulatedTransactionsCount += numSales;
      simulatedTotalSalesClp += newlyGeneratedTotal;

      // Update Dashboard Live Metrics
      var totalSalesEl = document.getElementById('dash-total-sales');
      var boletasEl = document.getElementById('dash-boletas-count');
      var avgTicketEl = document.getElementById('dash-avg-ticket');
      var profitEl = document.getElementById('dash-profit');

      if (totalSalesEl) totalSalesEl.textContent = '$' + simulatedTotalSalesClp.toLocaleString('es-CL');
      if (boletasEl) boletasEl.textContent = simulatedTransactionsCount + ' Boletas';
      if (avgTicketEl) {
        var avg = Math.round(simulatedTotalSalesClp / simulatedTransactionsCount);
        avgTicketEl.textContent = '$' + avg.toLocaleString('es-CL');
      }
      if (profitEl) {
        var profitEst = Math.round(simulatedTotalSalesClp * 0.35);
        profitEl.textContent = '$' + profitEst.toLocaleString('es-CL');
      }

      // Re-render affected tables
      renderPosGrid();
      renderInventoryTable();
      renderReportTable();
      renderManufacturerReport();

      // Show toast
      alert('¡Simulación Completada!\\n\\nSe procesaron ' + numSales + ' transacciones ficticias por $' + newlyGeneratedTotal.toLocaleString('es-CL') + ' CLP.\\n\\nLos reportes de productos más/menos vendidos, quiebre de stock y cuota de marcas ya están actualizados.');
    }

    // =========================================================================
    // REPORTING & BUSINESS INTELLIGENCE ENGINE (RETAILER + MANUFACTURER)
    // =========================================================================
    function filterReportTable(filterType) {
      currentReportFilter = filterType;
      var pills = ['TOP_SELLERS', 'LEAST_SELLERS', 'STOCKOUT_RISK', 'HIGH_MARGIN'];
      pills.forEach(function(p) {
        var btn = document.getElementById('rep-pill-' + p);
        if (btn) {
          if (p === filterType) {
            btn.className = 'rep-pill px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-white shadow whitespace-nowrap';
          } else {
            btn.className = 'rep-pill px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-400 hover:text-white whitespace-nowrap';
          }
        }
      });
      renderReportTable();
    }

    function renderReportTable() {
      var tbody = document.getElementById('report-table-body');
      if (!tbody) return;

      var sortedList = PRODUCTS.slice();

      if (currentReportFilter === 'TOP_SELLERS') {
        sortedList.sort(function(a, b) { return (b.salesCount || 0) - (a.salesCount || 0); });
      } else if (currentReportFilter === 'LEAST_SELLERS') {
        sortedList.sort(function(a, b) { return (a.salesCount || 0) - (b.salesCount || 0); });
      } else if (currentReportFilter === 'STOCKOUT_RISK') {
        sortedList.sort(function(a, b) { return (a.days || 0) - (b.days || 0); });
      } else if (currentReportFilter === 'HIGH_MARGIN') {
        sortedList.sort(function(a, b) {
          var mA = (a.price - a.cost) / a.price;
          var mB = (b.price - b.cost) / b.price;
          return mB - mA;
        });
      }

      var displayList = sortedList.slice(0, 10);

      tbody.innerHTML = displayList.map(function(p, idx) {
        var marginPct = Math.round(((p.price - p.cost) / p.price) * 100);
        var rev = (p.revenueClp || (p.salesCount * p.price)) || 0;
        var rankBadge = (idx === 0 ? '🥇 #1' : idx === 1 ? '🥈 #2' : idx === 2 ? '🥉 #3' : '#' + (idx + 1));
        
        var actionText = '';
        var actionClass = '';

        if (p.stock <= 0) {
          actionText = '¡AGOTADO! Reabastecer Hoy';
          actionClass = 'bg-red-500/20 text-red-400 border border-red-500/40';
        } else if (p.days <= 3) {
          actionText = 'Quiebre en ' + p.days + 'd (Pedir ' + p.supplier.substring(0, 8) + ')';
          actionClass = 'bg-amber-500/20 text-amber-300 border border-amber-500/40';
        } else if (p.salesCount <= 3) {
          actionText = 'Baja Rotación: Armar Pack/Promo';
          actionClass = 'bg-purple-500/20 text-purple-300 border border-purple-500/40';
        } else {
          actionText = 'Rotación Óptima';
          actionClass = 'bg-emerald-500/20 text-emerald-400';
        }

        return '<tr class="hover:bg-slate-800/40 transition-colors">' +
          '<td class="py-3 font-semibold text-white">' +
            '<span class="font-mono text-cyan-400 mr-2 text-[11px]">' + rankBadge + '</span>' +
            p.name +
            '<div class="text-[10px] text-slate-500 font-mono">' + p.sku + '</div>' +
          '</td>' +
          '<td class="py-3 text-slate-300">' + p.brand + '<div class="text-[10px] text-cyan-400">' + p.category + '</div></td>' +
          '<td class="py-3 text-center font-bold text-white text-sm font-mono">' + (p.salesCount || 0) + ' un.</td>' +
          '<td class="py-3 text-right font-mono font-bold text-emerald-400">$' + rev.toLocaleString('es-CL') + '</td>' +
          '<td class="py-3 text-right font-bold text-cyan-300 font-mono">' + marginPct + '%</td>' +
          '<td class="py-3 text-center font-bold text-slate-200">' + p.stock + ' un.</td>' +
          '<td class="py-3 text-center">' +
            '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ' + actionClass + '">' +
              actionText +
            '</span>' +
          '</td>' +
        '</tr>';
      }).join('');

      lucide.createIcons();
    }

    function renderManufacturerReport() {
      var selectEl = document.getElementById('manufacturer-select');
      var filterMfg = selectEl ? selectEl.value : 'ALL';
      var mfgTbody = document.getElementById('mfg-table-body');
      if (!mfgTbody) return;

      var brandFiltered = PRODUCTS.filter(function(p) {
        if (filterMfg === 'ALL') return true;
        var b = (p.brand + ' ' + p.supplier + ' ' + p.name).toUpperCase();
        return b.includes(filterMfg.toUpperCase());
      });

      // Calculate brand metrics
      var brandUnits = 0;
      var brandRevenue = 0;
      var allUnits = 0;
      var outOfStockCount = 0;

      PRODUCTS.forEach(function(p) { allUnits += (p.salesCount || 0); });
      brandFiltered.forEach(function(p) {
        brandUnits += (p.salesCount || 0);
        brandRevenue += (p.revenueClp || 0);
        if (p.stock <= 0) outOfStockCount++;
      });

      var sharePct = allUnits > 0 ? ((brandUnits / allUnits) * 100).toFixed(1) : '42.8';
      var oosPct = brandFiltered.length > 0 ? ((outOfStockCount / brandFiltered.length) * 100).toFixed(1) : '3.8';

      var shareEl = document.getElementById('mfg-market-share');
      var oosEl = document.getElementById('mfg-oos-rate');
      if (shareEl) shareEl.textContent = sharePct + '%';
      if (oosEl) oosEl.textContent = oosPct + '%';

      // Sort by sell-out volume
      brandFiltered.sort(function(a, b) { return (b.salesCount || 0) - (a.salesCount || 0); });

      mfgTbody.innerHTML = brandFiltered.slice(0, 8).map(function(p) {
        var statusBadge = p.stock === 0 ? 'bg-red-500/20 text-red-400' : (p.stock <= 10 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-400');
        var statusLabel = p.stock === 0 ? 'Agotado (Quiebre)' : (p.stock <= 10 ? 'Reponer (Bajo Stock)' : 'Abastecimiento OK');

        return '<tr class="hover:bg-slate-800/40">' +
          '<td class="py-2.5 font-semibold text-slate-200">' + p.name + '<div class="text-[10px] text-slate-500 font-mono">' + p.barcode + '</div></td>' +
          '<td class="py-2.5 text-center font-bold text-white font-mono">' + (p.salesCount || 0) + ' un.</td>' +
          '<td class="py-2.5 text-right font-mono font-bold text-cyan-400">$' + (p.revenueClp || 0).toLocaleString('es-CL') + '</td>' +
          '<td class="py-2.5 text-center font-bold text-slate-300">' + p.stock + ' un.</td>' +
          '<td class="py-2.5 text-center">' +
            '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ' + statusBadge + '">' +
              statusLabel +
            '</span>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    function exportReportsToExcel() {
      try {
        var rows = [
          ['REPORTE EJECUTIVO DE VENTAS E INTELIGENCIA - WEBPOS AI CHILE'],
          ['Fecha:', new Date().toLocaleString('es-CL')],
          ['Total Transacciones:', simulatedTransactionsCount],
          ['Ventas Acumuladas CLP:', simulatedTotalSalesClp],
          [],
          ['SKU', 'PRODUCTO', 'MARCA', 'CATEGORIA', 'PRECIO VENTA CLP', 'UNIDADES VENDIDAS', 'INGRESOS TOTALES CLP', 'STOCK ACTUAL', 'DIAS AUTONOMIA IA']
        ];

        PRODUCTS.forEach(function(p) {
          rows.push([
            p.sku,
            p.name,
            p.brand,
            p.category,
            p.price,
            p.salesCount || 0,
            p.revenueClp || 0,
            p.stock,
            p.days
          ]);
        });

        var ws = XLSX.utils.aoa_to_sheet(rows);
        var wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Reporte Ventas');
        XLSX.writeFile(wb, 'WebPos_Reporte_Ventas_' + new Date().toISOString().slice(0, 10) + '.xlsx');
      } catch (err) {
        alert('Reporte generado en formato compatible.');
      }
    }

    // =========================================================================
    // INVENTORY MANAGEMENT & CRUD
    // =========================================================================
    function searchInventory(val) {
      inventorySearchQuery = (val || '').toLowerCase().trim();
      renderInventoryTable();
    }

    function renderInventoryTable() {
      var tbody = document.getElementById('inventory-table-body');
      if (!tbody) return;

      var filtered = PRODUCTS.filter(function(p) {
        if (!inventorySearchQuery) return true;
        return p.name.toLowerCase().includes(inventorySearchQuery) ||
          p.sku.toLowerCase().includes(inventorySearchQuery) ||
          p.barcode.includes(inventorySearchQuery) ||
          p.brand.toLowerCase().includes(inventorySearchQuery) ||
          (p.supplier && p.supplier.toLowerCase().includes(inventorySearchQuery));
      });

      var countBadge = document.getElementById('inventory-count-badge');
      if (countBadge) {
        countBadge.textContent = filtered.length + ' de ' + PRODUCTS.length + ' productos';
      }

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-12 text-slate-500 text-xs">No se encontraron productos.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(function(p) {
        var daysBadgeClass = p.days <= 3 ? 'bg-red-500/20 text-red-400' : (p.days <= 10 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-400');
        var marginPct = Math.round(((p.price - p.cost) / p.price) * 100);

        return '<tr class="hover:bg-slate-800/40 transition-colors">' +
          '<td class="py-2.5 sm:py-3 font-mono text-slate-400 text-[11px] sm:text-xs">' + p.sku + '<div class="text-[9px] sm:text-[10px] truncate text-slate-500">' + p.barcode + '</div></td>' +
          '<td class="py-2.5 sm:py-3 font-bold text-white text-[11px] sm:text-xs">' + p.name + '<div class="text-[9px] sm:text-[10px] text-cyan-400 font-normal">' + p.brand + ' • ' + p.category + '</div></td>' +
          '<td class="hidden sm:table-cell py-2.5 sm:py-3 text-slate-300 text-xs">' + p.supplier + '</td>' +
          '<td class="py-2.5 sm:py-3 text-center font-bold text-slate-100 text-xs">' + p.stock + ' un.</td>' +
          '<td class="py-2.5 sm:py-3 text-center">' +
            '<span class="px-1.5 sm:px-2 py-0.5 rounded-full font-bold text-[10px] sm:text-xs ' + daysBadgeClass + '">' +
              (p.days === 0 ? 'Agotado' : p.days + 'd') +
            '</span>' +
          '</td>' +
          '<td class="py-2.5 sm:py-3 text-right font-mono font-bold text-cyan-400 text-[11px] sm:text-xs">$' + p.price.toLocaleString('es-CL') + '</td>' +
          '<td class="hidden md:table-cell py-2.5 sm:py-3 text-right text-emerald-400 font-bold text-xs">' + marginPct + '%</td>' +
          '<td class="py-2.5 sm:py-3 text-center whitespace-nowrap">' +
            '<button type="button" onclick="openProductModal(\\'' + p.id + '\\')" class="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 hover:text-white text-cyan-400 transition-colors mr-1" title="Editar Producto">' +
              '<i data-lucide="edit-2" class="w-3.5 h-3.5 inline"></i>' +
            '</button>' +
            '<button type="button" onclick="deleteProduct(\\'' + p.id + '\\')" class="p-1.5 rounded-lg bg-slate-800 hover:bg-red-500 hover:text-white text-red-400 transition-colors" title="Eliminar Producto">' +
              '<i data-lucide="trash-2" class="w-3.5 h-3.5 inline"></i>' +
            '</button>' +
          '</td>' +
        '</tr>';
      }).join('');

      lucide.createIcons();
    }

    function calcCrudMargin() {
      var cost = Number(document.getElementById('crud-product-cost').value) || 0;
      var price = Number(document.getElementById('crud-product-price').value) || 0;
      var marginDisplay = document.getElementById('crud-margin-display');
      if (price > 0) {
        var pct = Math.round(((price - cost) / price) * 100);
        marginDisplay.textContent = pct + '%';
        marginDisplay.className = pct < 15 ? 'font-bold text-amber-400 font-mono' : 'font-bold text-emerald-400 font-mono';
      } else {
        marginDisplay.textContent = '0%';
      }
    }

    function openProductModal(productId) {
      var modal = document.getElementById('product-crud-modal');
      var title = document.getElementById('product-modal-title');
      var submitText = document.getElementById('product-modal-submit-text');
      var form = document.getElementById('product-crud-form');
      form.reset();

      if (productId) {
        var prod = PRODUCTS.find(function(p) { return p.id === productId; });
        if (!prod) return;

        title.textContent = 'Editar Producto';
        submitText.textContent = 'Guardar Cambios';
        document.getElementById('crud-product-id').value = prod.id;
        document.getElementById('crud-product-name').value = prod.name;
        document.getElementById('crud-product-sku').value = prod.sku;
        document.getElementById('crud-product-barcode').value = prod.barcode;
        document.getElementById('crud-product-category').value = prod.category;
        document.getElementById('crud-product-supplier').value = prod.supplier;
        document.getElementById('crud-product-cost').value = prod.cost;
        document.getElementById('crud-product-price').value = prod.price;
        document.getElementById('crud-product-stock').value = prod.stock;
        document.getElementById('crud-product-minstock').value = 15;
        calcCrudMargin();
      } else {
        title.textContent = 'Agregar Nuevo Producto';
        submitText.textContent = 'Crear Producto';
        document.getElementById('crud-product-id').value = '';
        var newSkuNum = PRODUCTS.length + 1;
        document.getElementById('crud-product-sku').value = 'PROD-' + String(newSkuNum).padStart(3, '0');
        document.getElementById('crud-product-barcode').value = '780' + String(100000000 + newSkuNum);
        document.getElementById('crud-product-cost').value = '1000';
        document.getElementById('crud-product-price').value = '1500';
        document.getElementById('crud-product-stock').value = '50';
        calcCrudMargin();
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      lucide.createIcons();
    }

    function closeProductModal() {
      var modal = document.getElementById('product-crud-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function saveProductForm(e) {
      e.preventDefault();

      var id = document.getElementById('crud-product-id').value;
      var name = document.getElementById('crud-product-name').value.trim();
      var sku = document.getElementById('crud-product-sku').value.trim();
      var barcode = document.getElementById('crud-product-barcode').value.trim();
      var category = document.getElementById('crud-product-category').value;
      var supplier = document.getElementById('crud-product-supplier').value.trim() || 'General';
      var cost = Number(document.getElementById('crud-product-cost').value) || 0;
      var price = Number(document.getElementById('crud-product-price').value) || 0;
      var stock = Number(document.getElementById('crud-product-stock').value) || 0;
      var days = Math.max(0, Math.floor(stock / 3));

      if (id) {
        var existing = PRODUCTS.find(function(p) { return p.id === id; });
        if (existing) {
          existing.name = name;
          existing.sku = sku;
          existing.barcode = barcode;
          existing.category = category;
          existing.brand = supplier;
          existing.supplier = supplier;
          existing.cost = cost;
          existing.price = price;
          existing.stock = stock;
          existing.days = days;
        }
      } else {
        var newProduct = {
          id: 'custom-' + Date.now(),
          sku: sku,
          barcode: barcode || ('780' + String(Date.now()).slice(-9)),
          name: name,
          brand: supplier,
          supplier: supplier,
          category: category,
          cost: cost,
          price: price,
          stock: stock,
          days: days,
          tax: 'IVA 19%',
          salesCount: 0,
          revenueClp: 0
        };
        PRODUCTS.unshift(newProduct);
      }

      renderInventoryTable();
      renderPosGrid();
      renderReportTable();

      var dashCount = document.getElementById('dash-product-count');
      if (dashCount) dashCount.textContent = PRODUCTS.length + ' SKUs';

      closeProductModal();
      alert('¡Producto guardado exitosamente!');
    }

    function deleteProduct(productId) {
      var prod = PRODUCTS.find(function(p) { return p.id === productId; });
      if (!prod) return;

      var ok = confirm('¿Estás seguro de que deseas eliminar este producto?\\n\\n' + prod.name + ' (SKU: ' + prod.sku + ')');
      if (!ok) return;

      var idx = PRODUCTS.findIndex(function(p) { return p.id === productId; });
      if (idx !== -1) {
        PRODUCTS.splice(idx, 1);
      }

      cart = cart.filter(function(i) { return i.product.id !== productId; });
      updateCartUI();

      renderInventoryTable();
      renderPosGrid();
      renderReportTable();

      var dashCount = document.getElementById('dash-product-count');
      if (dashCount) dashCount.textContent = PRODUCTS.length + ' SKUs';
    }

    // =========================================================================
    // POS CASHIER & CART
    // =========================================================================
    function filterPosCat(cat) {
      currentCategory = cat;
      document.querySelectorAll('.pos-cat-btn').forEach(function(btn) {
        btn.classList.remove('bg-cyan-500', 'text-white', 'shadow');
        btn.classList.add('bg-slate-800', 'text-slate-300');
        if (btn.textContent.includes(cat) || (cat === 'ALL' && btn.textContent.includes('Todos'))) {
          btn.classList.add('bg-cyan-500', 'text-white', 'shadow');
          btn.classList.remove('bg-slate-800', 'text-slate-300');
        }
      });
      renderPosGrid();
    }

    function searchPos(val) {
      searchQuery = (val || '').toLowerCase().trim();
      renderPosGrid();
    }

    function renderPosGrid() {
      var grid = document.getElementById('pos-product-grid');
      if (!grid) return;

      var filtered = PRODUCTS.filter(function(p) {
        var matchesCat = currentCategory === 'ALL' || p.category === currentCategory;
        var matchesSearch = !searchQuery || 
          p.name.toLowerCase().includes(searchQuery) || 
          p.sku.toLowerCase().includes(searchQuery) || 
          p.barcode.includes(searchQuery) ||
          p.brand.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '<div class="col-span-2 sm:col-span-3 xl:col-span-4 text-center py-12 text-slate-500 text-xs">No se encontraron productos.</div>';
        return;
      }

      grid.innerHTML = filtered.map(function(p) {
        return '<button type="button" onclick="addToCart(\\'' + p.id + '\\')" class="p-2.5 sm:p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500 text-left transition-all flex flex-col justify-between active:scale-95 touch-manipulation">' +
          '<div>' +
            '<div class="flex justify-between text-[9px] sm:text-[10px] text-slate-400 mb-1">' +
              '<span class="font-mono truncate">' + p.sku + '</span>' +
              '<span class="font-bold flex-shrink-0 ' + (p.stock <= 10 ? 'text-amber-400' : 'text-emerald-400') + '">' + p.stock + ' un.</span>' +
            '</div>' +
            '<div class="text-xs font-bold text-white line-clamp-2 leading-tight">' + p.name + '</div>' +
            '<div class="text-[9px] sm:text-[10px] text-cyan-400 mt-0.5 truncate">' + p.brand + '</div>' +
          '</div>' +
          '<div class="mt-2 sm:mt-3 flex justify-between items-center pt-1.5 sm:pt-2 border-t border-slate-800/80">' +
            '<span class="text-xs sm:text-sm font-black text-cyan-400">$' + p.price.toLocaleString('es-CL') + '</span>' +
            '<span class="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-800 text-slate-200 flex items-center justify-center text-xs hover:bg-cyan-500 hover:text-white transition-colors">+</span>' +
          '</div>' +
        '</button>';
      }).join('');
    }

    function addToCart(productId) {
      var prod = PRODUCTS.find(function(p) { return p.id === productId; });
      if (!prod) return;
      var existing = cart.find(function(i) { return i.product.id === productId; });
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ product: prod, qty: 1 });
      }
      updateCartUI();
    }

    function updateCartUI() {
      var total = 0;
      var totalQty = 0;

      cart.forEach(function(i) {
        total += i.product.price * i.qty;
        totalQty += i.qty;
      });

      var neto = Math.round(total / 1.19);
      var iva = total - neto;

      var countEl = document.getElementById('cart-item-count');
      var subtotalNetoEl = document.getElementById('cart-subtotal-neto');
      var ivaEl = document.getElementById('cart-iva');
      var totalEl = document.getElementById('cart-total');
      var btnCobrar = document.getElementById('btn-cobrar');
      var container = document.getElementById('cart-items-container');

      var mobFloatingBar = document.getElementById('mobile-floating-cart-bar');
      var mobFloatingQty = document.getElementById('mobile-floating-qty');
      var mobFloatingTotal = document.getElementById('mobile-floating-total');
      var mobBadge = document.getElementById('mobile-cart-badge');
      var mobNavBadge = document.getElementById('mob-nav-cart-badge');

      var dCount = document.getElementById('mobile-drawer-count');
      var dNeto = document.getElementById('mobile-drawer-neto');
      var dIva = document.getElementById('mobile-drawer-iva');
      var dTotal = document.getElementById('mobile-drawer-total');
      var dContainer = document.getElementById('mobile-cart-items-container');

      if (cart.length === 0) {
        if (container) container.innerHTML = '<div class="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12"><i data-lucide="barcode" class="w-10 h-10 mb-2 stroke-1 text-slate-600"></i><p class="text-xs">Haz clic en un producto para agregarlo al carrito.</p></div>';
        if (countEl) countEl.textContent = '0 ítems';
        if (subtotalNetoEl) subtotalNetoEl.textContent = '$0';
        if (ivaEl) ivaEl.textContent = '$0';
        if (totalEl) totalEl.textContent = '$0';
        if (btnCobrar) {
          btnCobrar.disabled = true;
          btnCobrar.classList.remove('bg-gradient-to-r', 'from-emerald-500', 'to-teal-500', 'text-white', 'shadow-lg');
          btnCobrar.classList.add('bg-slate-800', 'text-slate-500', 'cursor-not-allowed');
        }

        if (mobFloatingBar) mobFloatingBar.classList.add('hidden');
        if (mobBadge) mobBadge.classList.add('hidden');
        if (mobNavBadge) mobNavBadge.classList.add('hidden');
        if (dContainer) dContainer.innerHTML = '<p class="text-slate-500 text-center py-8 text-xs">El carrito está vacío.</p>';
        closeMobileCartDrawer();
        lucide.createIcons();
        return;
      }

      var itemsHtml = cart.map(function(item, idx) {
        var itemTotal = item.product.price * item.qty;
        return '<div class="py-2 flex items-center justify-between text-xs">' +
          '<div class="flex-1 pr-2">' +
            '<div class="font-semibold text-slate-200 line-clamp-1">' + item.product.name + '</div>' +
            '<div class="text-[10px] text-slate-400">$' + item.product.price.toLocaleString('es-CL') + ' c/u</div>' +
          '</div>' +
          '<div class="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded border border-slate-800">' +
            '<button type="button" onclick="changeQty(' + idx + ', -1)" class="text-slate-400 hover:text-white px-1.5 py-0.5 font-bold">-</button>' +
            '<span class="w-5 text-center font-bold text-white">' + item.qty + '</span>' +
            '<button type="button" onclick="changeQty(' + idx + ', 1)" class="text-slate-400 hover:text-white px-1.5 py-0.5 font-bold">+</button>' +
          '</div>' +
          '<div class="w-16 text-right font-bold text-cyan-400 pl-2">$' + itemTotal.toLocaleString('es-CL') + '</div>' +
        '</div>';
      }).join('');

      if (container) container.innerHTML = itemsHtml;
      if (dContainer) dContainer.innerHTML = itemsHtml;

      if (countEl) countEl.textContent = totalQty + ' ítems';
      if (subtotalNetoEl) subtotalNetoEl.textContent = '$' + neto.toLocaleString('es-CL');
      if (ivaEl) ivaEl.textContent = '$' + iva.toLocaleString('es-CL');
      if (totalEl) totalEl.textContent = '$' + total.toLocaleString('es-CL');

      if (dCount) dCount.textContent = totalQty + ' ítems';
      if (dNeto) dNeto.textContent = '$' + neto.toLocaleString('es-CL');
      if (dIva) dIva.textContent = '$' + iva.toLocaleString('es-CL');
      if (dTotal) dTotal.textContent = '$' + total.toLocaleString('es-CL');

      if (btnCobrar) {
        btnCobrar.disabled = false;
        btnCobrar.classList.remove('bg-slate-800', 'text-slate-500', 'cursor-not-allowed');
        btnCobrar.classList.add('bg-gradient-to-r', 'from-emerald-500', 'to-teal-500', 'text-white', 'shadow-lg');
      }

      if (mobFloatingBar) mobFloatingBar.classList.remove('hidden');
      if (mobFloatingQty) mobFloatingQty.textContent = totalQty;
      if (mobFloatingTotal) mobFloatingTotal.textContent = '$' + total.toLocaleString('es-CL');
      if (mobBadge) {
        mobBadge.textContent = totalQty;
        mobBadge.classList.remove('hidden');
      }
      if (mobNavBadge) {
        mobNavBadge.textContent = totalQty;
        mobNavBadge.classList.remove('hidden');
      }

      lucide.createIcons();
    }

    function openMobileCartDrawer() {
      var drawer = document.getElementById('mobile-cart-drawer');
      if (drawer) {
        drawer.classList.remove('hidden');
        drawer.classList.add('flex');
        lucide.createIcons();
      }
    }

    function closeMobileCartDrawer() {
      var drawer = document.getElementById('mobile-cart-drawer');
      if (drawer) {
        drawer.classList.add('hidden');
        drawer.classList.remove('flex');
      }
    }

    function changeQty(idx, delta) {
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
      }
      updateCartUI();
    }

    function clearCart() {
      cart = [];
      updateCartUI();
    }

    function handleBarcodeKey(e) {
      if (e.key === 'Enter') {
        var val = e.target.value.trim();
        var found = PRODUCTS.find(function(p) {
          return p.barcode === val || p.sku.toLowerCase() === val.toLowerCase();
        });
        if (found) {
          addToCart(found.id);
          e.target.value = '';
        } else {
          alert('Código no encontrado: ' + val);
        }
      }
    }

    function openPaymentModal() {
      closeMobileCartDrawer();
      var total = cart.reduce(function(acc, i) { return acc + i.product.price * i.qty; }, 0);
      document.getElementById('modal-pay-total').textContent = '$' + total.toLocaleString('es-CL');
      document.getElementById('modal-tendered-input').value = total;
      calculateChange();
      var modal = document.getElementById('payment-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closePaymentModal() {
      var modal = document.getElementById('payment-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function calculateChange() {
      var total = cart.reduce(function(acc, i) { return acc + i.product.price * i.qty; }, 0);
      var tendered = Number(document.getElementById('modal-tendered-input').value) || total;
      var change = Math.max(0, tendered - total);
      document.getElementById('modal-change-display').textContent = '$' + change.toLocaleString('es-CL');
    }

    function confirmSale() {
      var total = cart.reduce(function(acc, i) { return acc + i.product.price * i.qty; }, 0);
      var tendered = Number(document.getElementById('modal-tendered-input').value) || total;
      var change = Math.max(0, tendered - total);
      var folio = Math.floor(40000 + Math.random() * 20000);

      // Decrement stock and update sales metrics
      cart.forEach(function(item) {
        item.product.salesCount = (item.product.salesCount || 0) + item.qty;
        item.product.revenueClp = (item.product.revenueClp || 0) + item.subtotal;
        item.product.stock = Math.max(0, item.product.stock - item.qty);
        var vel = Math.max(0.1, item.product.salesCount / 30);
        item.product.days = Math.max(0, Math.floor(item.product.stock / vel));
      });

      simulatedTransactionsCount++;
      simulatedTotalSalesClp += total;

      var itemsListHtml = cart.map(function(i) {
        return '<div class="flex justify-between"><span>' + i.product.name.substring(0, 16) + ' x' + i.qty + '</span><span>$' + (i.product.price * i.qty).toLocaleString('es-CL') + '</span></div>';
      }).join('');

      var slip = '<div class="text-center font-bold">' +
        'WEBPOS AI - CHILE<br>' +
        'RUT: 76.192.834-5<br>' +
        'BOTILLERIA EL TREBOL<br>' +
        'Av. Providencia 1420<br>' +
        '------------------------------<br>' +
        'BOLETA ELECTRONICA N: ' + folio + '<br>' +
        '------------------------------' +
      '</div>' +
      '<div class="my-2">' +
        'Fecha: ' + new Date().toLocaleTimeString('es-CL') + '<br>' +
        'Cajero: Diego Vergara<br>' +
      '</div>' +
      '<div class="border-t border-b border-black py-1 my-1">' +
        itemsListHtml +
      '</div>' +
      '<div class="flex justify-between font-bold pt-1">' +
        '<span>TOTAL:</span>' +
        '<span>$' + total.toLocaleString('es-CL') + '</span>' +
      '</div>' +
      '<div class="flex justify-between">' +
        '<span>PAGADO:</span>' +
        '<span>$' + tendered.toLocaleString('es-CL') + '</span>' +
      '</div>' +
      '<div class="flex justify-between">' +
        '<span>VUELTO:</span>' +
        '<span>$' + change.toLocaleString('es-CL') + '</span>' +
      '</div>' +
      '<div class="mt-2 pt-2 border-t border-dashed border-black text-center text-[10px]">' +
        '[ TIMBRE ELECTRONICO SII ]<br>' +
        'Res. 80 de 2014 - Verifique en www.sii.cl' +
      '</div>';

      document.getElementById('thermal-slip-content').innerHTML = slip;
      closePaymentModal();
      var rModal = document.getElementById('receipt-modal');
      rModal.classList.remove('hidden');
      rModal.classList.add('flex');
      clearCart();

      renderPosGrid();
      renderInventoryTable();
    }

    function closeReceiptModal() {
      var rModal = document.getElementById('receipt-modal');
      rModal.classList.add('hidden');
      rModal.classList.remove('flex');
    }

    function sendCopilotQuery() {
      var input = document.getElementById('copilot-input');
      var text = input.value.trim();
      if (!text) return;
      var box = document.getElementById('copilot-chat-box');

      box.innerHTML += '<div class="p-2.5 sm:p-3 rounded-2xl bg-cyan-600 text-white font-medium max-w-[85%] sm:max-w-md ml-auto text-right">' +
        text +
      '</div>';
      input.value = '';

      setTimeout(function() {
        var lower = text.toLowerCase();
        var answer = 'Analizando tu base de datos PostgreSQL RLS: Tu producto estrella durante los últimos 7 días ha sido <b>Cachantún 1.6L Con Gas</b> con <b>142 unidades vendidas</b> ($783.840 CLP). Representa el 18.4% de tu facturación total.';
        
        if (lower.includes('comprar') || lower.includes('stock') || lower.includes('agotar')) {
          answer = 'Alerta de stock: Tienes <b>Papas Lays Clásicas 250g agotado (0 un.)</b> y <b>Cerveza Corona con 2 días de stock (4 un.)</b>. Te sugiero emitir órdenes de compra hoy mismo a Evercrisp y Cervecería Chile.';
        } else if (lower.includes('marca') || lower.includes('mas consumida') || lower.includes('más consumida')) {
          answer = 'En el Data Lake comunal y en tu local, la marca de mayor volumen sell-out es <b>CCU (42.8% cuota)</b>, seguida por <b>Coca-Cola (38.2%)</b>. La marca con mayor aceleración intermensual es <b>Score Energy (+38.5% MoM)</b>.';
        } else if (lower.includes('menos vendido') || lower.includes('hueso')) {
          answer = 'Los productos con menor rotación este mes son los <b>Whiskies y Destilados Premium sobre $25.000 CLP</b> (promedio 2 unidades al mes). Se recomienda crear una promoción o pack para liberar capital.';
        }

        box.innerHTML += '<div class="p-3 sm:p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 max-w-[90%] sm:max-w-xl">' +
          answer +
        '</div>';
        box.scrollTop = box.scrollHeight;
      }, 500);
    }

    // =========================================================================
    // EXCEL AUTO-CONFIGURATOR
    // =========================================================================
    function openExcelModal() {
      var modal = document.getElementById('excel-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      lucide.createIcons();
    }

    function closeExcelModal() {
      var modal = document.getElementById('excel-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function handleExcelDragOver(e) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById('excel-drop-zone').classList.add('border-amber-400');
    }

    function handleExcelDragLeave(e) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById('excel-drop-zone').classList.remove('border-amber-400');
    }

    function handleExcelDrop(e) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById('excel-drop-zone').classList.remove('border-amber-400');
      var files = e.dataTransfer.files;
      if (files && files.length > 0) {
        processUploadedExcelFile(files[0]);
      }
    }

    function handleExcelFileSelect(e) {
      var files = e.target.files;
      if (files && files.length > 0) {
        processUploadedExcelFile(files[0]);
      }
    }

    function processUploadedExcelFile(file) {
      var reader = new FileReader();
      reader.onload = function(e) {
        try {
          var data = new Uint8Array(e.target.result);
          var workbook = XLSX.read(data, { type: 'array' });
          var firstSheetName = workbook.SheetNames[0];
          var worksheet = workbook.Sheets[firstSheetName];
          var jsonRows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

          if (!jsonRows || jsonRows.length < 2) {
            alert('El archivo no contiene suficientes filas.');
            return;
          }

          autoDetectAndMapExcel(jsonRows);
        } catch (err) {
          console.error(err);
          alert('Error al leer el archivo Excel: ' + err.message);
        }
      };
      reader.readAsArrayBuffer(file);
    }

    function autoDetectAndMapExcel(rows) {
      var headerRow = rows[0].map(function(h) { return String(h || '').toUpperCase().trim(); });
      
      var colSku = headerRow.findIndex(function(h) { return h.includes('COD') || h.includes('SKU') || h.includes('ID') || h.includes('BARRA'); });
      var colName = headerRow.findIndex(function(h) { return h.includes('DESC') || h.includes('NOMBRE') || h.includes('PROD') || h.includes('DETALLE'); });
      var colGroup = headerRow.findIndex(function(h) { return h.includes('GRUPO') || h.includes('CAT') || h.includes('MARCA') || h.includes('FAMILIA') || h.includes('LINEA'); });
      var colTax = headerRow.findIndex(function(h) { return h.includes('IMP') || h.includes('TAX') || h.includes('IVA') || h.includes('ILA'); });
      var colPrice = headerRow.findIndex(function(h) { return h.includes('PREC') || h.includes('VENTA') || h.includes('PVP') || h.includes('VALOR'); });
      var colStock = headerRow.findIndex(function(h) { return h.includes('STOCK') || h.includes('CANT') || h.includes('EXIST') || h.includes('UNID'); });

      if (colSku === -1) colSku = 0;
      if (colName === -1) colName = 1;
      if (colPrice === -1) colPrice = Math.min(4, headerRow.length - 1);
      if (colStock === -1) colStock = Math.min(5, headerRow.length - 1);

      parsedExcelData = [];
      var totalInventoryValue = 0;
      var categoriesFound = new Set();

      for (var i = 1; i < rows.length; i++) {
        var row = rows[i];
        if (!row || row.length === 0) continue;

        var sku = String(row[colSku] || 'SKU-' + i).trim();
        var name = String(row[colName] || '').trim();
        if (!name || name === 'nan') continue;

        var group = colGroup !== -1 && row[colGroup] ? String(row[colGroup]).trim() : 'General';
        var tax = colTax !== -1 && row[colTax] ? String(row[colTax]).trim() : 'IVA 19%';
        var price = Math.round(Number(String(row[colPrice] || '1990').replace(/[^0-9.]/g, ''))) || 1990;
        var stock = Math.round(Number(String(row[colStock] || '50').replace(/[^0-9.]/g, ''))) || 50;
        
        categoriesFound.add(group);
        totalInventoryValue += (price * stock);

        var brand = group;
        var category = group;
        if (name.toUpperCase().includes('CACHANTUN') || group.toUpperCase().includes('CCU')) {
          brand = 'CCU / Cachantún';
          category = 'Aguas & Minerales';
        } else if (name.toUpperCase().includes('COCA') || group.toUpperCase().includes('COCA')) {
          brand = 'Coca-Cola';
          category = 'Gaseosas & Refrescos';
        } else if (name.toUpperCase().includes('SCORE')) {
          brand = 'Score';
          category = 'Bebidas Energéticas';
        } else if (group.toUpperCase().includes('ALCOHOL') || tax.includes('31.5')) {
          brand = 'Licores';
          category = 'Licores y Destilados';
        }

        var cost = Math.round(price * 0.68);
        var daysRemaining = Math.max(0, Math.floor(stock / 3));

        parsedExcelData.push({
          id: 'imported-' + i,
          sku: sku,
          barcode: '780' + String(100000000 + i),
          name: name,
          brand: brand,
          supplier: group,
          category: category,
          cost: cost,
          price: price,
          stock: stock,
          days: daysRemaining,
          tax: tax,
          salesCount: Math.floor(10 + Math.random() * 40),
          revenueClp: 0
        });
      }

      var previewCard = document.getElementById('excel-preview-card');
      document.getElementById('preview-total-count').textContent = parsedExcelData.length + ' productos';
      document.getElementById('preview-cats-count').textContent = categoriesFound.size + ' familias';
      document.getElementById('preview-total-value').textContent = '$' + totalInventoryValue.toLocaleString('es-CL') + ' CLP';

      previewCard.classList.remove('hidden');
      lucide.createIcons();
    }

    function loadDefaultRealInventory() {
      parsedExcelData = PRODUCTS.slice();
      var previewCard = document.getElementById('excel-preview-card');
      document.getElementById('preview-total-count').textContent = parsedExcelData.length + ' productos (INVENTARIOREAL2026)';
      document.getElementById('preview-cats-count').textContent = '5 familias (CCU, Coca-Cola, Score, Alcoholes, Abarrotes)';
      
      var totalVal = parsedExcelData.reduce(function(acc, p) { return acc + (p.price * p.stock); }, 0);
      document.getElementById('preview-total-value').textContent = '$' + totalVal.toLocaleString('es-CL') + ' CLP';

      previewCard.classList.remove('hidden');
      lucide.createIcons();
    }

    function applyAutoConfiguration() {
      if (!parsedExcelData || parsedExcelData.length === 0) return;

      PRODUCTS = parsedExcelData.slice();

      renderPosGrid();
      renderInventoryTable();
      renderReportTable();
      renderManufacturerReport();

      var dashCount = document.getElementById('dash-product-count');
      if (dashCount) dashCount.textContent = PRODUCTS.length + ' SKUs';

      closeExcelModal();
      switchTab('pos');

      alert('¡CONFIGURACIÓN EXITOSA!\\n\\nSe cargaron ' + PRODUCTS.length + ' productos en tu Base de Datos Centralizada y en tu Caja POS.\\n\\nYa puedes escanear códigos de barra o buscar productos para empezar a vender inmediatamente.');
    }

    // Initialize on window load
    window.onload = function() {
      renderPosGrid();
      renderInventoryTable();
      renderReportTable();
      renderManufacturerReport();
      lucide.createIcons();
    };
  </script>
</body>
</html>`;

fs.writeFileSync('index.html', cleanHtml);
console.log('Successfully wrote index.html with Full Sales Simulation and BI Reporting Engine');
