const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add SheetJS script tag in head
if (!html.includes('xlsx.full.min.js')) {
  html = html.replace(
    '<!-- Lucide Icons -->',
    '<!-- SheetJS (Excel Parser) -->\n  <script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>\n  <!-- Lucide Icons -->'
  );
}

// 2. Add "Cargar Excel" button in the Top Navbar
const navButtonHtml = `
          <button onclick="openExcelModal()" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold shadow-md shadow-amber-500/20 flex items-center space-x-1.5 transition-all hover:scale-105 active:scale-95">
            <i data-lucide="upload-cloud" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Cargar Excel (Auto-Configurar)</span>
            <span class="sm:hidden">Excel</span>
          </button>
`;

if (!html.includes('openExcelModal()')) {
  html = html.replace(
    '<!-- Right Status Badge -->',
    `${navButtonHtml}\n        <!-- Right Status Badge -->`
  );
}

// 3. Add Magic Excel Onboarding Modal HTML before </body>
const excelModalHtml = `
  <!-- ==================== MODAL: MAGIC EXCEL AUTO-CONFIGURATOR ==================== -->
  <div id="excel-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-md hidden items-center justify-center p-4">
    <div class="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl relative text-xs">
      
      <button onclick="closeExcelModal()" class="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800">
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
        <span>¿No tienes un archivo a mano?</span>
        <button 
          onclick="loadDefaultRealInventory()"
          class="text-cyan-400 hover:text-cyan-300 font-semibold underline flex items-center space-x-1"
        >
          <i data-lucide="refresh-cw" class="w-3 h-3 inline"></i>
          <span>Cargar "INVENTARIOREAL2026.xlsx" (277 productos de ejemplo)</span>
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

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
          <div class="p-2 rounded bg-slate-900 border border-slate-800">
            <div class="text-slate-400">Columnas Detectadas:</div>
            <div id="preview-cols-detected" class="font-bold text-slate-200 mt-0.5 truncate">Código, Nombre, Precio...</div>
          </div>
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
          onclick="applyAutoConfiguration()"
          class="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-2 transition-transform active:scale-98"
        >
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>Auto-Configurar Todo Mi Negocio Ahora</span>
        </button>
      </div>

    </div>
  </div>
`;

if (!html.includes('id="excel-modal"')) {
  html = html.replace('</body>', `${excelModalHtml}\n</body>`);
}

// 4. Add JavaScript functions for SheetJS file reading and auto-configuration
const jsExcelEngine = `
    // =========================================================================
    // MAGIC EXCEL AUTO-CONFIGURATOR LOGIC
    // =========================================================================
    let parsedExcelData = [];

    function openExcelModal() {
      const modal = document.getElementById('excel-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      lucide.createIcons();
    }

    function closeExcelModal() {
      const modal = document.getElementById('excel-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function handleExcelDragOver(e) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById('excel-drop-zone').classList.add('border-amber-400', 'bg-slate-950');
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
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        processUploadedExcelFile(files[0]);
      }
    }

    function handleExcelFileSelect(e) {
      const files = e.target.files;
      if (files && files.length > 0) {
        processUploadedExcelFile(files[0]);
      }
    }

    function processUploadedExcelFile(file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const jsonRows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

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

    // Heuristic column auto-detection
    function autoDetectAndMapExcel(rows) {
      const headerRow = rows[0].map(h => String(h || '').toUpperCase().trim());
      
      let colSku = headerRow.findIndex(h => h.includes('COD') || h.includes('SKU') || h.includes('ID') || h.includes('BARRA'));
      let colName = headerRow.findIndex(h => h.includes('DESC') || h.includes('NOMBRE') || h.includes('PROD') || h.includes('DETALLE'));
      let colGroup = headerRow.findIndex(h => h.includes('GRUPO') || h.includes('CAT') || h.includes('MARCA') || h.includes('FAMILIA') || h.includes('LINEA'));
      let colTax = headerRow.findIndex(h => h.includes('IMP') || h.includes('TAX') || h.includes('IVA') || h.includes('ILA'));
      let colPrice = headerRow.findIndex(h => h.includes('PREC') || h.includes('VENTA') || h.includes('PVP') || h.includes('VALOR'));
      let colStock = headerRow.findIndex(h => h.includes('STOCK') || h.includes('CANT') || h.includes('EXIST') || h.includes('UNID'));

      if (colSku === -1) colSku = 0;
      if (colName === -1) colName = 1;
      if (colPrice === -1) colPrice = Math.min(4, headerRow.length - 1);
      if (colStock === -1) colStock = Math.min(5, headerRow.length - 1);

      parsedExcelData = [];
      let totalInventoryValue = 0;
      const categoriesFound = new Set();

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row || row.length === 0) continue;

        const sku = String(row[colSku] || 'SKU-' + i).trim();
        const name = String(row[colName] || '').trim();
        if (!name || name === 'nan') continue;

        const group = colGroup !== -1 && row[colGroup] ? String(row[colGroup]).trim() : 'General';
        const tax = colTax !== -1 && row[colTax] ? String(row[colTax]).trim() : 'IVA 19%';
        const price = Math.round(Number(String(row[colPrice] || '1990').replace(/[^0-9.]/g, ''))) || 1990;
        const stock = Math.round(Number(String(row[colStock] || '50').replace(/[^0-9.]/g, ''))) || 50;
        
        categoriesFound.add(group);
        totalInventoryValue += (price * stock);

        // Auto-detect brand & category
        let brand = group;
        let category = group;
        if (name.toUpperCase().includes('CACHANTUN') || group.toUpperCase().includes('CCU')) {
          brand = 'CCU / Cachantún';
          category = 'Aguas & Gaseosas';
        } else if (name.toUpperCase().includes('COCA') || group.toUpperCase().includes('COCA')) {
          brand = 'Coca-Cola';
          category = 'Gaseosas';
        } else if (name.toUpperCase().includes('SCORE')) {
          brand = 'Score';
          category = 'Energéticas';
        } else if (group.toUpperCase().includes('ALCOHOL') || tax.includes('31.5')) {
          brand = 'Licores';
          category = 'Licores y Destilados';
        }

        const cost = Math.round(price * 0.68);
        const daysRemaining = Math.max(0, Math.floor(stock / 3));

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

      // Display Preview Card
      const previewCard = document.getElementById('excel-preview-card');
      document.getElementById('preview-total-count').textContent = parsedExcelData.length + ' productos';
      document.getElementById('preview-cats-count').textContent = categoriesFound.size + ' familias';
      document.getElementById('preview-total-value').textContent = '$' + totalInventoryValue.toLocaleString('es-CL') + ' CLP';
      
      const sampleContainer = document.getElementById('preview-sample-rows');
      sampleContainer.innerHTML = parsedExcelData.slice(0, 3).map(p => \`
        <div class="flex justify-between p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px]">
          <span class="font-semibold text-slate-200 truncate max-w-[200px]">\${p.name}</span>
          <span class="font-mono text-cyan-400">$\${p.price.toLocaleString('es-CL')} (Stock: \${p.stock})</span>
        </div>
      \`).join('');

      previewCard.classList.remove('hidden');
      lucide.createIcons();
    }

    function loadDefaultRealInventory() {
      // Direct load of the real 277 products
      parsedExcelData = [...PRODUCTS];
      const previewCard = document.getElementById('excel-preview-card');
      document.getElementById('preview-total-count').textContent = parsedExcelData.length + ' productos (INVENTARIOREAL2026)';
      document.getElementById('preview-cats-count').textContent = '5 familias (CCU, Coca-Cola, Score, Alcoholes, Abarrotes)';
      
      const totalVal = parsedExcelData.reduce((acc, p) => acc + p.price * p.stock, 0);
      document.getElementById('preview-total-value').textContent = '$' + totalVal.toLocaleString('es-CL') + ' CLP';

      const sampleContainer = document.getElementById('preview-sample-rows');
      sampleContainer.innerHTML = parsedExcelData.slice(0, 3).map(p => \`
        <div class="flex justify-between p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px]">
          <span class="font-semibold text-slate-200 truncate max-w-[200px]">\${p.name}</span>
          <span class="font-mono text-cyan-400">$\${p.price.toLocaleString('es-CL')} (Stock: \${p.stock})</span>
        </div>
      \`).join('');

      previewCard.classList.remove('hidden');
      lucide.createIcons();
    }

    function applyAutoConfiguration() {
      if (!parsedExcelData || parsedExcelData.length === 0) return;

      // 1. Replace live PRODUCTS array
      PRODUCTS.length = 0;
      parsedExcelData.forEach(p => PRODUCTS.push(p));

      // 2. Re-render POS Grid & Inventory Table
      renderPosGrid();
      renderInventoryTable();

      // 3. Close modal & switch to POS
      closeExcelModal();
      switchTab('pos');

      // 4. Show Celebration Toast
      alert('¡CONFIGURACIÓN EXITOSA!\\n\\nSe cargaron ' + PRODUCTS.length + ' productos en tu Base de Datos Centralizada y en tu Caja POS.\\n\\nYa puedes escanear códigos de barra o buscar productos para empezar a vender inmediatamente.');
    }
`;

// Insert the JS engine into the script tag in index.html
html = html.replace(
  '// Initialize',
  `${jsExcelEngine}\n\n    // Initialize`
);

fs.writeFileSync('index.html', html);
console.log('Successfully added Magic Excel Onboarding Engine to index.html');
