const fs = require('fs');

// Load real products from INVENTARIOREAL2026 bundle
const realProducts = JSON.parse(fs.readFileSync('real_inventory_bundle.json', 'utf8'));

console.log(`Loaded ${realProducts.length} products for index.html`);

const productsJs = JSON.stringify(realProducts.map(p => ({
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
  days: p.daysRemaining,
  tax: p.rawTax
})));

const cleanHtml = `<!DOCTYPE html>
<html lang="es" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>WebPos AI — Sistema POS & Data Lake Nacional de Consumo</title>
  <!-- Tailwind CSS CDN -->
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
  <!-- SheetJS (Excel Parser) -->
  <script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    /* Thermal Slip simulation */
    .thermal-receipt {
      font-family: 'Courier New', Courier, monospace;
      font-size: 12px;
      line-height: 1.35;
      background-color: #fff;
      color: #000;
      border: 1px dashed #cbd5e1;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #475569; }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased">

  <!-- TOP BAR -->
  <header class="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        
        <!-- Logo & Store Switcher -->
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2.5 cursor-pointer" onclick="switchTab('dashboard')">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <i data-lucide="store" class="w-5 h-5 text-white"></i>
            </div>
            <div>
              <span class="text-xl font-black tracking-tight text-white">
                WebPos <span class="text-cyan-400">AI</span>
              </span>
              <span class="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] uppercase font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800 rounded">
                SaaS Chile $20k/mes
              </span>
            </div>
          </div>

          <div class="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs">
            <i data-lucide="layers" class="w-3.5 h-3.5 text-cyan-400"></i>
            <span class="font-medium text-slate-200">Botillería El Trébol (Providencia)</span>
            <span class="text-[10px] text-cyan-400 font-mono">RUT: 76.192.834-5</span>
          </div>
        </div>

        <!-- Navigation Tabs -->
        <nav class="flex items-center space-x-1">
          <button type="button" onclick="switchTab('dashboard')" id="tab-btn-dashboard" class="nav-tab px-3 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 bg-slate-800 text-cyan-400 border border-slate-700">
            <i data-lucide="bar-chart-3" class="w-4 h-4"></i>
            <span class="hidden sm:inline">Dashboard</span>
          </button>
          <button type="button" onclick="switchTab('pos')" id="tab-btn-pos" class="nav-tab px-3 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20 hover:brightness-110">
            <i data-lucide="shopping-cart" class="w-4 h-4"></i>
            <span>Caja POS</span>
          </button>
          <button type="button" onclick="switchTab('inventory')" id="tab-btn-inventory" class="nav-tab px-3 py-2 rounded-lg text-xs font-medium flex items-center space-x-1.5 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="package" class="w-4 h-4"></i>
            <span class="hidden md:inline">Inventario IA</span>
          </button>
          <button type="button" onclick="switchTab('datalake')" id="tab-btn-datalake" class="nav-tab px-3 py-2 rounded-lg text-xs font-medium flex items-center space-x-1.5 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="database" class="w-4 h-4"></i>
            <span class="hidden md:inline">Data Lake</span>
            <span class="px-1.5 py-0.2 text-[9px] rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">B2B</span>
          </button>
          <button type="button" onclick="switchTab('customers')" id="tab-btn-customers" class="nav-tab px-3 py-2 rounded-lg text-xs font-medium flex items-center space-x-1.5 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="users" class="w-4 h-4"></i>
            <span class="hidden lg:inline">Clientes</span>
          </button>
          <button type="button" onclick="switchTab('copilot')" id="tab-btn-copilot" class="nav-tab px-3 py-2 rounded-lg text-xs font-medium flex items-center space-x-1.5 text-slate-300 hover:text-white hover:bg-slate-800">
            <i data-lucide="sparkles" class="w-4 h-4 text-cyan-400"></i>
            <span class="hidden sm:inline">Copilot</span>
            <span class="px-1.5 py-0.2 text-[9px] rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">IA</span>
          </button>
        </nav>

        <!-- Right Action: Auto-Configurator Button -->
        <div class="flex items-center space-x-3">
          <button type="button" onclick="openExcelModal()" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold shadow-md shadow-amber-500/20 flex items-center space-x-1.5 transition-all hover:scale-105 active:scale-95">
            <i data-lucide="upload-cloud" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Cargar Excel (Auto-Configurar)</span>
            <span class="sm:hidden">Excel</span>
          </button>

          <div class="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-800 text-[11px] text-emerald-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Data Lake: Activo</span>
          </div>
        </div>

      </div>
    </div>
  </header>

  <!-- MAIN CONTAINER -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- ==================== 1. DASHBOARD TAB ==================== -->
    <section id="view-dashboard" class="tab-view space-y-6">
      
      <!-- Welcome Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-2xl font-black text-white">Dashboard Ejecutivo</h1>
            <span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800">
              Botillería / Minimarket
            </span>
          </div>
          <p class="text-sm text-slate-400 mt-1">
            Resumen en tiempo real conectado al Data Lake Nacional de Consumo.
          </p>
        </div>

        <div class="flex items-center space-x-3">
          <button type="button" onclick="switchTab('pos')" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center space-x-2">
            <i data-lucide="shopping-cart" class="w-4 h-4"></i>
            <span>Abrir Caja POS</span>
          </button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div class="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-2">
            <span class="text-xs font-medium uppercase tracking-wider">Ventas del Día</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <i data-lucide="trending-up" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="text-2xl font-black text-white">$489.500 CLP</div>
          <div class="text-xs text-emerald-400 font-semibold mt-1">+14.2% vs ayer</div>
        </div>

        <div class="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-2">
            <span class="text-xs font-medium uppercase tracking-wider">Boletas Emitidas (SII)</span>
            <div class="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <i data-lucide="receipt" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="text-2xl font-black text-white">68 Boletas</div>
          <div class="text-[11px] text-slate-400 mt-1">100% transmitidas al SII</div>
        </div>

        <div class="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-2">
            <span class="text-xs font-medium uppercase tracking-wider">Ticket Promedio</span>
            <div class="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
              <i data-lucide="credit-card" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="text-2xl font-black text-white">$7.198 CLP</div>
          <div class="text-xs text-purple-400 font-semibold mt-1">2.8 ítems por venta</div>
        </div>

        <div class="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-2">
            <span class="text-xs font-medium uppercase tracking-wider">Utilidad Neta Est.</span>
            <div class="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <i data-lucide="trending-up" class="w-4 h-4"></i>
            </div>
          </div>
          <div class="text-2xl font-black text-cyan-400">$171.325 CLP</div>
          <div class="text-[11px] text-slate-400 mt-1">Margen promedio: 35.0%</div>
        </div>

        <div class="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between text-slate-400 mb-2">
            <span class="text-xs font-medium uppercase tracking-wider">Productos Activos</span>
            <div class="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <i data-lucide="package" class="w-4 h-4"></i>
            </div>
          </div>
          <div id="dash-product-count" class="text-2xl font-black text-white">277 SKUs</div>
          <div class="text-[11px] text-amber-400 font-semibold mt-1">Inventario Real 2026</div>
        </div>

      </div>

      <!-- Hourly Sales Chart + AI Alert -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div class="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-sm font-bold text-white flex items-center">
                <i data-lucide="clock" class="w-4 h-4 mr-2 text-cyan-400"></i>
                Ventas por Hora (Curva de Demanda en Tiempo Real)
              </h3>
              <p class="text-xs text-slate-400">Pico de venta detectado entre 19:00 y 22:00 hrs</p>
            </div>
            <span class="text-xs font-semibold px-2 py-1 bg-slate-800 rounded text-slate-300">Hoy</span>
          </div>

          <div class="h-44 flex items-end justify-between gap-3 pt-4 border-b border-slate-800 pb-2">
            <div class="flex-1 flex flex-col items-center"><div style="height: 25%" class="w-full max-w-[40px] bg-slate-800 rounded-t"></div><span class="text-[10px] text-slate-400 mt-1 font-mono">11h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 45%" class="w-full max-w-[40px] bg-slate-800 rounded-t"></div><span class="text-[10px] text-slate-400 mt-1 font-mono">13h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 35%" class="w-full max-w-[40px] bg-slate-800 rounded-t"></div><span class="text-[10px] text-slate-400 mt-1 font-mono">15h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 60%" class="w-full max-w-[40px] bg-slate-800 rounded-t"></div><span class="text-[10px] text-slate-400 mt-1 font-mono">17h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 100%" class="w-full max-w-[40px] bg-gradient-to-t from-cyan-600 to-cyan-400 shadow-lg shadow-cyan-500/30 rounded-t"></div><span class="text-[10px] text-cyan-400 font-bold mt-1 font-mono">19h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 85%" class="w-full max-w-[40px] bg-cyan-600 rounded-t"></div><span class="text-[10px] text-slate-400 mt-1 font-mono">21h</span></div>
            <div class="flex-1 flex flex-col items-center"><div style="height: 40%" class="w-full max-w-[40px] bg-slate-800 rounded-t"></div><span class="text-[10px] text-slate-400 mt-1 font-mono">23h</span></div>
          </div>
          <div class="flex justify-between text-xs text-slate-400 mt-3">
            <span>Apertura: 09:00</span>
            <span class="text-cyan-400 font-bold">Peak: 19:00 ($112.000 CLP)</span>
            <span>Cierre: 00:00</span>
          </div>
        </div>

        <div class="bg-gradient-to-br from-slate-900 to-cyan-950/40 p-6 rounded-2xl border border-cyan-900/40 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center space-x-2">
                <i data-lucide="sparkles" class="w-5 h-5 text-cyan-400"></i>
                <h3 class="text-sm font-bold text-white">IA Predictiva de Stock</h3>
              </div>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">3 Alertas</span>
            </div>

            <div class="space-y-2.5">
              <div class="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
                <div class="flex justify-between font-bold text-slate-200">
                  <span>Papas Lays Clásicas 250g</span>
                  <span class="text-red-400 font-bold">¡0 Días (Agotado)!</span>
                </div>
                <p class="text-[11px] text-slate-400 mt-1">Pérdida est. de $6.180/día. Pedir 48 un. a Evercrisp.</p>
              </div>
              <div class="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
                <div class="flex justify-between font-bold text-slate-200">
                  <span>Cerveza Corona Pack 6</span>
                  <span class="text-amber-300 font-bold">Quedan 2 días (4 un.)</span>
                </div>
                <p class="text-[11px] text-slate-400 mt-1">Riesgo de quiebre este viernes. Reordenar hoy.</p>
              </div>
              <div class="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
                <div class="flex justify-between font-bold text-slate-200">
                  <span>Cachantún 1.6L Con Gas</span>
                  <span class="text-amber-300 font-bold">Quedan 8 días</span>
                </div>
                <p class="text-[11px] text-slate-400 mt-1">Sugerido pedir reposición antes del jueves a CCU.</p>
              </div>
            </div>
          </div>

          <button type="button" onclick="switchTab('inventory')" class="w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold transition-colors">
            Gestionar Stock Completo →
          </button>
        </div>

      </div>

    </section>

    <!-- ==================== 2. POS CASHIER TAB ==================== -->
    <section id="view-pos" class="tab-view hidden space-y-4">
      <div class="h-[calc(100vh-10rem)] flex flex-col lg:flex-row gap-4">
        
        <!-- Left: Scanner & Product Catalog -->
        <div class="flex-1 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-4 overflow-hidden">
          
          <div class="flex gap-2 mb-3">
            <div class="relative flex-1">
              <i data-lucide="barcode" class="w-5 h-5 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input 
                id="barcode-scan-input" 
                oninput="searchPos(this.value)" 
                onkeydown="handleBarcodeKey(event)" 
                type="text" 
                placeholder="Escanear código de barra (EAN-13) o buscar por nombre (ej: Cachantún, CCU, Score)..." 
                class="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>
          </div>

          <!-- Category filter buttons -->
          <div class="flex space-x-2 overflow-x-auto pb-2 scrollbar-none mb-3">
            <button type="button" onclick="filterPosCat('ALL')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-white shadow whitespace-nowrap">Todos</button>
            <button type="button" onclick="filterPosCat('Gaseosas & Refrescos')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Gaseosas & CCU</button>
            <button type="button" onclick="filterPosCat('Aguas & Minerales')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Aguas Cachantún</button>
            <button type="button" onclick="filterPosCat('Bebidas Energéticas')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Energéticas Score</button>
            <button type="button" onclick="filterPosCat('Licores y Destilados')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Licores & Destilados</button>
            <button type="button" onclick="filterPosCat('Abarrotes y Alimentos')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Abarrotes</button>
          </div>

          <!-- Product Grid -->
          <div id="pos-product-grid" class="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 pr-1">
            <!-- Rendered by JS -->
          </div>
        </div>

        <!-- Right: Fast Shopping Cart -->
        <div class="w-full lg:w-96 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 class="text-sm font-bold text-white flex items-center">
                <i data-lucide="receipt" class="w-4 h-4 mr-1.5 text-cyan-400"></i>
                Ticket de Venta (Caja 01)
              </h3>
              <span id="cart-item-count" class="text-[11px] text-slate-400">0 ítems</span>
            </div>
            <button type="button" onclick="clearCart()" class="text-[11px] text-red-400 hover:text-red-300 font-semibold">Vaciar</button>
          </div>

          <div id="cart-items-container" class="flex-1 overflow-y-auto divide-y divide-slate-800/80 my-2 pr-1">
            <div class="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12">
              <i data-lucide="barcode" class="w-10 h-10 mb-2 stroke-1 text-slate-600"></i>
              <p class="text-xs">Haz clic en un producto o escanea su código de barra para iniciar la venta.</p>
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
    </section>

    <!-- ==================== 3. INVENTORY TAB ==================== -->
    <section id="view-inventory" class="tab-view hidden space-y-6">
      <div class="bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 class="text-xl font-black text-white flex items-center">
              <i data-lucide="package" class="w-5 h-5 mr-2 text-cyan-400"></i>
              Inventario Inteligente & Autonomía IA
            </h2>
            <p class="text-xs text-slate-400">Predicción de días de stock basados en el tiempo de entrega de tus proveedores.</p>
          </div>
          <div class="flex space-x-2">
            <button type="button" onclick="openExcelModal()" class="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow flex items-center space-x-1.5">
              <i data-lucide="upload-cloud" class="w-4 h-4"></i>
              <span>Subir Nuevo Excel</span>
            </button>
            <button type="button" onclick="alert('Orden de compra automática enviada a Coca-Cola Andina y CCU.')" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold shadow">
              Reabastecer con 1 Clic
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th class="py-3 font-semibold">SKU / Barcode</th>
                <th class="py-3 font-semibold">Producto</th>
                <th class="py-3 font-semibold">Proveedor</th>
                <th class="py-3 font-semibold text-center">Stock Actual</th>
                <th class="py-3 font-semibold text-center">Autonomía IA</th>
                <th class="py-3 font-semibold text-right">Precio Venta</th>
                <th class="py-3 font-semibold text-right">Margen</th>
              </tr>
            </thead>
            <tbody id="inventory-table-body" class="divide-y divide-slate-800/60">
              <!-- Rendered by JS -->
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ==================== 4. DATA LAKE B2B TAB ==================== -->
    <section id="view-datalake" class="tab-view hidden space-y-6">
      <div class="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-2xl border border-indigo-900/50 shadow-2xl">
        <div class="flex items-center space-x-2">
          <i data-lucide="database" class="w-6 h-6 text-indigo-400"></i>
          <h2 class="text-2xl font-black text-white">Data Lake Nacional de Consumo</h2>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            Nielsen-Killer B2B
          </span>
        </div>
        <p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl">
          Monetización de telemetría de retail independiente en tiempo real. Análisis sell-out para marcas de consumo masivo (CCU, Andina, Nestlé, CPG).
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 class="text-sm font-bold text-white mb-4 flex items-center">
            <i data-lucide="bar-chart-4" class="w-4 h-4 mr-2 text-cyan-400"></i>
            Radar de Cuota de Mercado Nacional (Market Share Sell-Out)
          </h3>
          <div class="space-y-4">
            <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div class="flex justify-between font-bold text-xs mb-1">
                <span class="text-white">Coca-Cola Company (Andina / Embonor)</span>
                <span class="text-cyan-400">54.2% Share (+3.4% MoM)</span>
              </div>
              <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div style="width: 54.2%" class="bg-cyan-400 h-full"></div>
              </div>
            </div>
            <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div class="flex justify-between font-bold text-xs mb-1">
                <span class="text-white">CCU Chile (Cristal, Heineken, Mistral)</span>
                <span class="text-cyan-400">46.8% Share (-0.8% MoM)</span>
              </div>
              <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div style="width: 46.8%" class="bg-blue-500 h-full"></div>
              </div>
            </div>
            <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div class="flex justify-between font-bold text-xs mb-1">
                <span class="text-white">Cervecería Chile (Corona, Budweiser, Becker)</span>
                <span class="text-cyan-400">32.1% Share (+5.2% MoM)</span>
              </div>
              <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div style="width: 32.1%" class="bg-indigo-400 h-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 class="text-sm font-bold text-white mb-2 flex items-center">
              <i data-lucide="shield-check" class="w-4 h-4 mr-2 text-emerald-400"></i>
              Privacidad y Monetización
            </h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Cumplimiento estricto con la Ley 21.096 de Chile. Los datos fluyen sin RUTs ni identidades de comercios individuales.
            </p>
            <div class="mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
              <div class="text-slate-400">API B2B Streaming:</div>
              <div class="text-cyan-400 font-mono font-bold mt-1">kafka.datalake.webpos.ai</div>
            </div>
          </div>
          <button type="button" onclick="alert('Solicitud enviada para suscripción Enterprise B2B.')" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs mt-4">
            Contratar Acceso API ($5,000 USD/mes)
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== 5. CUSTOMERS CRM TAB ==================== -->
    <section id="view-customers" class="tab-view hidden space-y-6">
      <div class="bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <h2 class="text-xl font-black text-white mb-4 flex items-center">
          <i data-lucide="users" class="w-5 h-5 mr-2 text-cyan-400"></i>
          Clientes & Matriz RFM (VIP / Frecuentes / Inactivos)
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <div class="font-bold text-white text-sm">Gonzalo Vergara Tapia</div>
              <div class="text-cyan-400 font-mono">14.821.934-2 • Providencia</div>
              <div class="text-slate-400 mt-1">Gasto: $840.500 CLP (42 compras)</div>
            </div>
            <span class="px-2.5 py-1 rounded-full font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">VIP</span>
          </div>
          <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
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

    <!-- ==================== 6. COPILOT AI TAB ==================== -->
    <section id="view-copilot" class="tab-view hidden space-y-4">
      <div class="h-[calc(100vh-10rem)] flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-6">
        <div class="flex items-center space-x-3 pb-4 border-b border-slate-800">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white">
            <i data-lucide="sparkles" class="w-5 h-5"></i>
          </div>
          <div>
            <h2 class="text-base font-bold text-white">Copiloto WebPos AI</h2>
            <p class="text-xs text-slate-400">Pregúntale en lenguaje natural sobre ventas, clientes o predicciones de compras.</p>
          </div>
        </div>

        <div id="copilot-chat-box" class="flex-1 overflow-y-auto py-4 space-y-4 text-xs">
          <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 max-w-xl">
            ¡Hola! Soy tu Copiloto WebPos AI. Puedes hacerme preguntas como:
            <ul class="list-disc pl-5 mt-2 space-y-1 text-cyan-300">
              <li>¿Cuál fue mi producto más vendido esta semana?</li>
              <li>¿Qué productos debería comprar para el próximo mes?</li>
              <li>¿Qué clientes han disminuido sus compras?</li>
            </ul>
          </div>
        </div>

        <div class="pt-2 border-t border-slate-800 flex gap-2">
          <input id="copilot-input" onkeydown="if(event.key === 'Enter') sendCopilotQuery()" type="text" placeholder="Escribe tu consulta de negocio..." class="flex-1 px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500">
          <button type="button" onclick="sendCopilotQuery()" class="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs flex items-center space-x-1">
            <span>Enviar</span>
            <i data-lucide="send" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    </section>

  </main>

  <!-- ==================== MODAL: PAYMENT ==================== -->
  <div id="payment-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-xs">
      <button type="button" onclick="closePaymentModal()" class="absolute top-4 right-4 text-slate-400 hover:text-white text-base">✕</button>
      <h3 class="text-base font-black text-white mb-2">Finalizar Venta & Boleta SII</h3>
      <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center mb-4">
        <span class="text-slate-400">Total a Pagar</span>
        <div id="modal-pay-total" class="text-2xl font-black text-emerald-400 font-mono mt-1">$0</div>
      </div>
      <div class="space-y-3 mb-4">
        <label class="block text-slate-400">Monto Entregado (Efectivo):</label>
        <input id="modal-tendered-input" oninput="calculateChange()" type="number" class="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono font-bold text-sm">
        <div class="flex justify-between text-slate-300">
          <span>Vuelto al Cliente:</span>
          <span id="modal-change-display" class="font-bold text-emerald-400 font-mono text-sm">$0</span>
        </div>
      </div>
      <button type="button" onclick="confirmSale()" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-xs shadow-lg">
        Emitir Boleta Electrónica (39)
      </button>
    </div>
  </div>

  <!-- ==================== MODAL: THERMAL RECEIPT SLIP ==================== -->
  <div id="receipt-modal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative text-center">
      <h3 class="text-sm font-bold text-white mb-2">¡Boleta Emitida Exitosamente!</h3>
      <div id="thermal-slip-content" class="thermal-receipt p-4 text-left rounded mb-4 max-h-72 overflow-y-auto">
        <!-- Rendered by JS -->
      </div>
      <div class="flex gap-2">
        <button type="button" onclick="window.print()" class="flex-1 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold">Imprimir</button>
        <button type="button" onclick="closeReceiptModal()" class="flex-1 py-2 rounded-xl bg-cyan-500 text-white text-xs font-bold">Nueva Venta</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL: MAGIC EXCEL AUTO-CONFIGURATOR ==================== -->
  <div id="excel-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-md hidden items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl relative text-xs">
      
      <button type="button" onclick="closeExcelModal()" class="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="flex items-center space-x-3 mb-2">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
          <i data-lucide="sparkles" class="w-6 h-6"></i>
        </div>
        <div>
          <h2 class="text-lg font-black text-white">Auto-Configuración Mágica de Negocio</h2>
          <span class="text-amber-400 font-semibold text-xs">Sube tu Excel y el software se configura automáticamente</span>
        </div>
      </div>
      
      <p class="text-slate-300 text-xs mb-5 leading-relaxed">
        No necesitas conocimientos técnicos. Sube cualquier archivo Excel (<span class="font-mono text-cyan-400">.xlsx, .xls</span>) o <span class="font-mono text-cyan-400">.csv</span> de tu almacén o botillería: nuestro motor detecta automáticamente tus productos, precios, impuestos chilenos y stock para crear tu base de datos y tu caja POS.
      </p>

      <!-- Drag & Drop Zone -->
      <div 
        id="excel-drop-zone"
        onclick="document.getElementById('excel-file-input').click()"
        ondragover="handleExcelDragOver(event)"
        ondragleave="handleExcelDragLeave(event)"
        ondrop="handleExcelDrop(event)"
        class="border-2 border-dashed border-slate-700 hover:border-amber-400 rounded-2xl p-8 text-center cursor-pointer transition-all bg-slate-950/70 hover:bg-slate-950 flex flex-col items-center justify-center space-y-3 group"
      >
        <div class="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 group-hover:scale-110 group-hover:bg-amber-500/20 flex items-center justify-center transition-transform">
          <i data-lucide="file-spreadsheet" class="w-8 h-8"></i>
        </div>
        <div>
          <div class="text-sm font-bold text-white group-hover:text-amber-300">
            Arrastra tu archivo Excel aquí o haz clic para seleccionarlo
          </div>
          <div class="text-[11px] text-slate-400 mt-1">
            Compatible con formatos de cualquier sistema anterior, planillas de proveedores o inventarios manuales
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

      <!-- Quick sample loader button -->
      <div class="flex items-center justify-between mt-3 text-slate-400 text-[11px]">
        <span>¿Quieres probar con datos reales ahora?</span>
        <button 
          type="button"
          onclick="loadDefaultRealInventory()"
          class="text-cyan-400 hover:text-cyan-300 font-semibold underline flex items-center space-x-1"
        >
          <i data-lucide="refresh-cw" class="w-3 h-3 inline"></i>
          <span>Cargar "INVENTARIOREAL2026.xlsx" (277 productos)</span>
        </button>
      </div>

      <!-- Preview summary card (hidden until file parsed) -->
      <div id="excel-preview-card" class="hidden mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div class="flex items-center justify-between text-xs font-bold text-white">
          <span class="flex items-center text-emerald-400">
            <i data-lucide="check-circle-2" class="w-4 h-4 mr-1.5"></i>
            Excel Analizado con Éxito
          </span>
          <span id="preview-total-count" class="font-mono text-cyan-400">0 productos</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Categorías:</div>
            <div id="preview-cats-count" class="font-bold text-slate-200 mt-0.5">5 familias</div>
          </div>
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Valor Inventario:</div>
            <div id="preview-total-value" class="font-bold text-emerald-400 mt-0.5 font-mono">$0 CLP</div>
          </div>
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Impuestos Chilenos:</div>
            <div class="font-bold text-cyan-400 mt-0.5">IVA 19% + ILA</div>
          </div>
        </div>

        <!-- Sample rows list -->
        <div class="text-[10px] text-slate-400 font-semibold uppercase">Primeros productos detectados:</div>
        <div id="preview-sample-rows" class="space-y-1 max-h-24 overflow-y-auto pr-1"></div>

        <!-- Action button -->
        <button 
          type="button"
          onclick="applyAutoConfiguration()"
          class="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-2 transition-transform active:scale-98"
        >
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>Auto-Configurar Todo Mi Negocio Ahora</span>
        </button>
      </div>

    </div>
  </div>

  <!-- SCRIPT LOGIC -->
  <script>
    // Product catalog data
    var PRODUCTS = ${productsJs};
    var cart = [];
    var currentCategory = 'ALL';
    var searchQuery = '';
    var parsedExcelData = [];

    function switchTab(tabId) {
      document.querySelectorAll('.tab-view').forEach(function(el) {
        el.classList.add('hidden');
      });
      var targetView = document.getElementById('view-' + tabId);
      if (targetView) {
        targetView.classList.remove('hidden');
      }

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
      lucide.createIcons();
    }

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
        grid.innerHTML = '<div class="col-span-4 text-center py-12 text-slate-500 text-xs">No se encontraron productos para esta búsqueda.</div>';
        return;
      }

      grid.innerHTML = filtered.map(function(p) {
        return '<button type="button" onclick="addToCart(\\'' + p.id + '\\')" class="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500 text-left transition-all flex flex-col justify-between active:scale-95">' +
          '<div>' +
            '<div class="flex justify-between text-[10px] text-slate-400 mb-1">' +
              '<span class="font-mono">' + p.sku + '</span>' +
              '<span class="font-bold ' + (p.stock <= 10 ? 'text-amber-400' : 'text-emerald-400') + '">' + p.stock + ' un.</span>' +
            '</div>' +
            '<div class="text-xs font-bold text-white line-clamp-2 leading-tight">' + p.name + '</div>' +
            '<div class="text-[10px] text-cyan-400 mt-0.5">' + p.brand + '</div>' +
          '</div>' +
          '<div class="mt-3 flex justify-between items-center pt-2 border-t border-slate-800/80">' +
            '<span class="text-sm font-black text-cyan-400">$' + p.price.toLocaleString('es-CL') + '</span>' +
            '<span class="w-6 h-6 rounded bg-slate-800 text-slate-200 flex items-center justify-center text-xs hover:bg-cyan-500 hover:text-white transition-colors">+</span>' +
          '</div>' +
        '</button>';
      }).join('');
    }

    function renderInventoryTable() {
      var tbody = document.getElementById('inventory-table-body');
      if (!tbody) return;

      tbody.innerHTML = PRODUCTS.map(function(p) {
        var daysBadgeClass = p.days <= 3 ? 'bg-red-500/20 text-red-400' : (p.days <= 10 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-400');
        var marginPct = Math.round(((p.price - p.cost) / p.price) * 100);

        return '<tr class="hover:bg-slate-800/40">' +
          '<td class="py-3 font-mono text-slate-400">' + p.sku + '<div class="text-[10px]">' + p.barcode + '</div></td>' +
          '<td class="py-3 font-bold text-white">' + p.name + '<div class="text-[10px] text-cyan-400">' + p.brand + '</div></td>' +
          '<td class="py-3 text-slate-300">' + p.supplier + '</td>' +
          '<td class="py-3 text-center font-bold text-slate-100">' + p.stock + ' un.</td>' +
          '<td class="py-3 text-center">' +
            '<span class="px-2 py-0.5 rounded-full font-bold ' + daysBadgeClass + '">' +
              (p.days === 0 ? 'Sin Stock' : p.days + ' días') +
            '</span>' +
          '</td>' +
          '<td class="py-3 text-right font-mono font-bold text-cyan-400">$' + p.price.toLocaleString('es-CL') + '</td>' +
          '<td class="py-3 text-right text-emerald-400 font-bold">' + marginPct + '%</td>' +
        '</tr>';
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
      var container = document.getElementById('cart-items-container');
      var countEl = document.getElementById('cart-item-count');
      var subtotalNetoEl = document.getElementById('cart-subtotal-neto');
      var ivaEl = document.getElementById('cart-iva');
      var totalEl = document.getElementById('cart-total');
      var btnCobrar = document.getElementById('btn-cobrar');

      if (cart.length === 0) {
        container.innerHTML = '<div class="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12">' +
          '<i data-lucide="barcode" class="w-10 h-10 mb-2 stroke-1 text-slate-600"></i>' +
          '<p class="text-xs">Haz clic en un producto para agregarlo al carrito.</p>' +
        '</div>';
        countEl.textContent = '0 ítems';
        subtotalNetoEl.textContent = '$0';
        ivaEl.textContent = '$0';
        totalEl.textContent = '$0';
        btnCobrar.disabled = true;
        btnCobrar.classList.remove('bg-emerald-500', 'text-white', 'shadow-lg');
        btnCobrar.classList.add('bg-slate-800', 'text-slate-500', 'cursor-not-allowed');
        lucide.createIcons();
        return;
      }

      var total = 0;
      var totalQty = 0;

      container.innerHTML = cart.map(function(item, idx) {
        var itemTotal = item.product.price * item.qty;
        total += itemTotal;
        totalQty += item.qty;
        return '<div class="py-2 flex items-center justify-between text-xs">' +
          '<div class="flex-1 pr-2">' +
            '<div class="font-semibold text-slate-200 line-clamp-1">' + item.product.name + '</div>' +
            '<div class="text-[10px] text-slate-400">$' + item.product.price.toLocaleString('es-CL') + ' c/u</div>' +
          '</div>' +
          '<div class="flex items-center space-x-1 bg-slate-950 px-2 py-1 rounded border border-slate-800">' +
            '<button type="button" onclick="changeQty(' + idx + ', -1)" class="text-slate-400 hover:text-white px-1">-</button>' +
            '<span class="w-5 text-center font-bold text-white">' + item.qty + '</span>' +
            '<button type="button" onclick="changeQty(' + idx + ', 1)" class="text-slate-400 hover:text-white px-1">+</button>' +
          '</div>' +
          '<div class="w-16 text-right font-bold text-cyan-400 pl-2">$' + itemTotal.toLocaleString('es-CL') + '</div>' +
        '</div>';
      }).join('');

      var neto = Math.round(total / 1.19);
      var iva = total - neto;

      countEl.textContent = totalQty + ' ítems';
      subtotalNetoEl.textContent = '$' + neto.toLocaleString('es-CL');
      ivaEl.textContent = '$' + iva.toLocaleString('es-CL');
      totalEl.textContent = '$' + total.toLocaleString('es-CL');

      btnCobrar.disabled = false;
      btnCobrar.classList.remove('bg-slate-800', 'text-slate-500', 'cursor-not-allowed');
      btnCobrar.classList.add('bg-gradient-to-r', 'from-emerald-500', 'to-teal-500', 'text-white', 'shadow-lg');
      lucide.createIcons();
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

      box.innerHTML += '<div class="p-3 rounded-2xl bg-cyan-600 text-white font-medium max-w-md ml-auto text-right">' +
        text +
      '</div>';
      input.value = '';

      setTimeout(function() {
        var answer = 'Analizando tu base de datos PostgreSQL RLS: Tu producto estrella durante los últimos 7 días ha sido <b>Cachantún 1.6L Con Gas</b> con <b>142 unidades vendidas</b> ($783.840 CLP). Representa el 18.4% de tu facturación total.';
        if (text.toLowerCase().includes('comprar') || text.toLowerCase().includes('stock')) {
          answer = 'Sugerencia de compra: Te quedan <b>2 días de stock de Cerveza Corona Pack 6</b> y <b>Papas Lays está agotado</b>. Debes emitir pedidos hoy a Evercrisp y Cervecería Chile para no quebrar stock este fin de semana.';
        }
        box.innerHTML += '<div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 max-w-xl">' +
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
            alert('El archivo no contiene suficientes filas de productos.');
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
          tax: tax
        });
      }

      var previewCard = document.getElementById('excel-preview-card');
      document.getElementById('preview-total-count').textContent = parsedExcelData.length + ' productos';
      document.getElementById('preview-cats-count').textContent = categoriesFound.size + ' familias';
      document.getElementById('preview-total-value').textContent = '$' + totalInventoryValue.toLocaleString('es-CL') + ' CLP';
      
      var sampleContainer = document.getElementById('preview-sample-rows');
      sampleContainer.innerHTML = parsedExcelData.slice(0, 3).map(function(p) {
        return '<div class="flex justify-between p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px]">' +
          '<span class="font-semibold text-slate-200 truncate max-w-[200px]">' + p.name + '</span>' +
          '<span class="font-mono text-cyan-400">$' + p.price.toLocaleString('es-CL') + ' (Stock: ' + p.stock + ')</span>' +
        '</div>';
      }).join('');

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

      var sampleContainer = document.getElementById('preview-sample-rows');
      sampleContainer.innerHTML = parsedExcelData.slice(0, 3).map(function(p) {
        return '<div class="flex justify-between p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px]">' +
          '<span class="font-semibold text-slate-200 truncate max-w-[200px]">' + p.name + '</span>' +
          '<span class="font-mono text-cyan-400">$' + p.price.toLocaleString('es-CL') + ' (Stock: ' + p.stock + ')</span>' +
        '</div>';
      }).join('');

      previewCard.classList.remove('hidden');
      lucide.createIcons();
    }

    function applyAutoConfiguration() {
      if (!parsedExcelData || parsedExcelData.length === 0) return;

      PRODUCTS = parsedExcelData.slice();

      renderPosGrid();
      renderInventoryTable();
      var countEl = document.getElementById('dash-product-count');
      if (countEl) countEl.textContent = PRODUCTS.length + ' SKUs';

      closeExcelModal();
      switchTab('pos');

      alert('¡CONFIGURACIÓN EXITOSA!\\n\\nSe cargaron ' + PRODUCTS.length + ' productos en tu Base de Datos Centralizada y en tu Caja POS.\\n\\nYa puedes escanear códigos de barra o buscar productos para empezar a vender inmediatamente.');
    }

    // Initialize on window load
    window.onload = function() {
      renderPosGrid();
      renderInventoryTable();
      lucide.createIcons();
    };
  </script>
</body>
</html>`;

fs.writeFileSync('index.html', cleanHtml);
console.log('Successfully wrote clean index.html');
