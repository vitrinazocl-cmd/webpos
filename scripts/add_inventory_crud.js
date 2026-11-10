const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Replace the view-inventory section with an upgraded CRUD inventory view
const oldInventoryRegex = /<section id="view-inventory" class="tab-view hidden space-y-4 sm:space-y-6">[\s\S]*?<\/section>/;

const newInventoryHtml = `<section id="view-inventory" class="tab-view hidden space-y-4 sm:space-y-6">
      <div class="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800">
        
        <!-- Header with Title, Actions & New Product Button -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <h2 class="text-lg sm:text-xl font-black text-white flex items-center">
              <i data-lucide="package" class="w-5 h-5 mr-2 text-cyan-400"></i>
              Gestión de Inventario & Productos
            </h2>
            <p class="text-xs text-slate-400">Agrega, edita precios, ajusta stock o elimina productos directamente.</p>
          </div>
          
          <div class="flex flex-wrap items-center gap-2">
            <!-- New Product Button -->
            <button 
              type="button" 
              onclick="openProductModal()" 
              class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-cyan-500/20 flex items-center space-x-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <i data-lucide="plus-circle" class="w-4 h-4"></i>
              <span>+ Nuevo Producto</span>
            </button>

            <!-- Upload Excel Button -->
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

        <!-- Inventory Search & Category Filter Bar -->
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

        <!-- Responsive Table Container -->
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
            <tbody id="inventory-table-body" class="divide-y divide-slate-800/60">
              <!-- Rendered by JS -->
            </tbody>
          </table>
        </div>

      </div>
    </section>`;

html = html.replace(oldInventoryRegex, newInventoryHtml);

// 2. Add Modal for Creating / Editing Products (CRUD modal)
const productModalHtml = `
  <!-- ==================== MODAL: ADD / EDIT PRODUCT ==================== -->
  <div id="product-crud-modal" class="fixed inset-0 z-50 bg-black/85 backdrop-blur-md hidden items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="bg-slate-900 border-t sm:border border-slate-700/80 rounded-t-3xl sm:rounded-2xl w-full max-w-lg p-5 sm:p-6 shadow-2xl relative text-xs max-h-[92vh] overflow-y-auto">
      
      <button type="button" onclick="closeProductModal()" class="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="flex items-center space-x-2.5 mb-3">
        <div class="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
          <i data-lucide="edit-3" class="w-5 h-5" id="product-modal-icon"></i>
        </div>
        <div>
          <h3 class="text-base font-black text-white" id="product-modal-title">Editar Producto</h3>
          <p class="text-[11px] text-slate-400">Actualiza los datos, precios y stock en tiempo real.</p>
        </div>
      </div>

      <form id="product-crud-form" onsubmit="saveProductForm(event)" class="space-y-3">
        <input type="hidden" id="crud-product-id" value="">

        <!-- Name -->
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

        <!-- SKU & Barcode -->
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

        <!-- Category & Supplier -->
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

        <!-- Prices: Cost & Selling Price -->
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

        <!-- Stock: Current & Minimum -->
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

        <!-- Action buttons -->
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
`;

if (!html.includes('id="product-crud-modal"')) {
  html = html.replace('</body>', `${productModalHtml}\n</body>`);
}

// 3. Add CRUD JavaScript functions to Script Logic
const crudJsFunctions = `
    var inventorySearchQuery = '';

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
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-12 text-slate-500 text-xs">No se encontraron productos que coincidan con la búsqueda.</td></tr>';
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
            '<button type="button" onclick="openProductModal(\\'' + p.id + '\\')" class="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 hover:text-white text-cyan-400 transition-colors mr-1" title="Editar Información & Precio">' +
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
        if (pct < 15) {
          marginDisplay.className = 'font-bold text-amber-400 font-mono';
        } else {
          marginDisplay.className = 'font-bold text-emerald-400 font-mono';
        }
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
        // Edit existing product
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
        // Create new product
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
          tax: 'IVA 19%'
        };
        PRODUCTS.unshift(newProduct);
      }

      // Re-render views
      renderInventoryTable();
      renderPosGrid();

      // Update Dashboard counter
      var dashCount = document.getElementById('dash-product-count');
      if (dashCount) dashCount.textContent = PRODUCTS.length + ' SKUs';

      closeProductModal();
      alert('¡Producto guardado exitosamente!\\n\\nLos cambios ya están reflejados en el inventario y listos para cobrar en la Caja POS.');
    }

    function deleteProduct(productId) {
      var prod = PRODUCTS.find(function(p) { return p.id === productId; });
      if (!prod) return;

      var ok = confirm('¿Estás seguro de que deseas eliminar este producto?\\n\\n' + prod.name + ' (SKU: ' + prod.sku + ')\\n\\nSe quitará del inventario y de la Caja POS.');
      if (!ok) return;

      var idx = PRODUCTS.findIndex(function(p) { return p.id === productId; });
      if (idx !== -1) {
        PRODUCTS.splice(idx, 1);
      }

      // Also remove from cart if present
      cart = cart.filter(function(i) { return i.product.id !== productId; });
      updateCartUI();

      // Re-render views
      renderInventoryTable();
      renderPosGrid();

      var dashCount = document.getElementById('dash-product-count');
      if (dashCount) dashCount.textContent = PRODUCTS.length + ' SKUs';
    }
`;

// Replace renderInventoryTable with the enhanced CRUD functions
const oldRenderInvRegex = /function renderInventoryTable\(\) \{[\s\S]*?\n    \}/;
html = html.replace(oldRenderInvRegex, crudJsFunctions);

fs.writeFileSync('index.html', html);
console.log('Successfully injected Full Inventory CRUD into index.html');
