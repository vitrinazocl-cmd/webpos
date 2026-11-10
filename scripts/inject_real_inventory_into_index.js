const fs = require('fs');
const path = require('path');

const realProducts = JSON.parse(fs.readFileSync('real_inventory_bundle.json', 'utf8'));

// Read index.html
let html = fs.readFileSync('index.html', 'utf8');

// Format array for index.html
const jsArrayString = JSON.stringify(realProducts.map(p => ({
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

// Replace const PRODUCTS = [...] in index.html
const regex = /const PRODUCTS = \[[\s\S]*?\];/;
html = html.replace(regex, `const PRODUCTS = ${jsArrayString};`);

// Also update category filter buttons in index.html POS & Inventory
const categoryFilterHtml = `
  <div class="flex space-x-2 overflow-x-auto pb-2 scrollbar-none mb-3">
    <button onclick="filterPosCat('ALL')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-white shadow whitespace-nowrap">Todos (277)</button>
    <button onclick="filterPosCat('Gaseosas & Refrescos')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Gaseosas & CCU</button>
    <button onclick="filterPosCat('Aguas & Minerales')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Aguas Cachantún</button>
    <button onclick="filterPosCat('Bebidas Energéticas')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Energéticas Score</button>
    <button onclick="filterPosCat('Licores y Destilados')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Licores & Destilados</button>
    <button onclick="filterPosCat('Abarrotes y Alimentos')" class="pos-cat-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white whitespace-nowrap">Abarrotes</button>
  </div>
`;

// Insert category filter right above pos-product-grid
html = html.replace(
  '<div id="pos-product-grid"',
  `${categoryFilterHtml}\n          <div id="pos-product-grid"`
);

// Add filterPosCat and search functionality to JS in index.html
const extraFunctions = `
    let currentCategory = 'ALL';
    let searchQuery = '';

    function filterPosCat(cat) {
      currentCategory = cat;
      document.querySelectorAll('.pos-cat-btn').forEach(btn => {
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
      searchQuery = val.toLowerCase().trim();
      renderPosGrid();
    }
`;

html = html.replace(
  'let cart = [];',
  `let cart = [];\n${extraFunctions}`
);

// Update renderPosGrid to support filtering by category and search
const newRenderPosGrid = `
    function renderPosGrid() {
      const grid = document.getElementById('pos-product-grid');
      const filtered = PRODUCTS.filter(p => {
        const matchesCat = currentCategory === 'ALL' || p.category === currentCategory;
        const matchesSearch = !searchQuery || 
          p.name.toLowerCase().includes(searchQuery) || 
          p.sku.toLowerCase().includes(searchQuery) || 
          p.barcode.includes(searchQuery) ||
          p.brand.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '<div class="col-span-4 text-center py-12 text-slate-500 text-xs">No se encontraron productos para esta búsqueda o categoría.</div>';
        return;
      }

      grid.innerHTML = filtered.map(p => \`
        <button onclick="addToCart('\${p.id}')" class="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500 text-left transition-all flex flex-col justify-between">
          <div>
            <div class="flex justify-between text-[10px] text-slate-400 mb-1">
              <span class="font-mono">\${p.sku}</span>
              <span class="font-bold \${p.stock <= 10 ? 'text-amber-400' : 'text-emerald-400'}">\${p.stock} un.</span>
            </div>
            <div class="text-xs font-bold text-white line-clamp-2 leading-tight">\${p.name}</div>
            <div class="text-[10px] text-cyan-400 mt-0.5">\${p.brand} • \${p.category}</div>
          </div>
          <div class="mt-3 flex justify-between items-center pt-2 border-t border-slate-800/80">
            <span class="text-sm font-black text-cyan-400">$\${p.price.toLocaleString('es-CL')}</span>
            <span class="w-6 h-6 rounded bg-slate-800 text-slate-200 flex items-center justify-center text-xs hover:bg-cyan-500 hover:text-white transition-colors">+</span>
          </div>
        </button>
      \`).join('');
    }
`;

html = html.replace(/function renderPosGrid\(\) \{[\s\S]*?\n    \}/, newRenderPosGrid);

// Update search input to call searchPos
html = html.replace(
  'id="barcode-scan-input" onkeydown="handleBarcodeKey(event)" type="text" placeholder="Escanear código de barra (EAN-13) o SKU y presiona Enter..."',
  'id="barcode-scan-input" oninput="searchPos(this.value)" onkeydown="handleBarcodeKey(event)" type="text" placeholder="Escanear código de barra (EAN-13) o buscar por nombre/SKU (ej: Cachantún, CCU, Score)..."'
);

fs.writeFileSync('index.html', html);
console.log('Successfully updated index.html with 277 real products and interactive filters.');
