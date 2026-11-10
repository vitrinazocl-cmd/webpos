'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Barcode, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Banknote, 
  Receipt, 
  Printer, 
  CheckCircle2, 
  X, 
  Tag, 
  Sparkles,
  ArrowRight,
  Split,
  Percent
} from 'lucide-react';
import { Product, CartItem, PaymentMethod, SaleTransaction } from '../../types';
import { INITIAL_PRODUCTS } from '../../lib/mockData';

export default function PosPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [barcodeInput, setBarcodeInput] = useState('');
  
  // Checkout & Payment State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('efectivo');
  const [tenderedCash, setTenderedCash] = useState<number>(0);
  const [discountTotal, setDiscountTotal] = useState<number>(0);
  const [dteType, setDteType] = useState<'boleta_electronica' | 'factura'>('boleta_electronica');
  
  // Receipt Modal State
  const [completedSale, setCompletedSale] = useState<SaleTransaction | null>(null);

  const barcodeInputRef = useRef<HTMLInputElement>(null);

  // Auto focus barcode input on mount
  useEffect(() => {
    barcodeInputRef.current?.focus();
  }, []);

  const categories = ['ALL', 'Bebidas y Licores', 'Snacks y Confites', 'Panadería y Abarrotes', 'Ferretería y Construcción'];

  // Filter products by search & category
  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: (item.quantity + 1) * item.unitPrice - item.discount,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: 1,
          unitPrice: product.sellingPrice,
          discount: 0,
          subtotal: product.sellingPrice,
        },
      ];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              subtotal: newQty * item.unitPrice - item.discount,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const found = products.find(
      (p) => p.barcode === barcodeInput.trim() || p.sku.toLowerCase() === barcodeInput.trim().toLowerCase()
    );

    if (found) {
      addToCart(found);
      setBarcodeInput('');
    } else {
      alert(`Código [${barcodeInput}] no registrado en catálogo.`);
    }
  };

  // Calculations
  const grossSubtotal = cart.reduce((acc, item) => acc + item.subtotal, 0);
  const totalAmount = Math.max(0, grossSubtotal - discountTotal);
  const neto = Math.round(totalAmount / 1.19);
  const iva = totalAmount - neto;
  const cashChange = Math.max(0, (tenderedCash || totalAmount) - totalAmount);

  // Quick cash bill shortcuts (CLP)
  const quickBills = [1000, 2000, 5000, 10000, 20000];

  const handleOpenPayment = () => {
    if (cart.length === 0) return;
    setTenderedCash(totalAmount);
    setIsPaymentModalOpen(true);
  };

  const handleCompleteSale = () => {
    const saleNumber = Math.floor(100000 + Math.random() * 900000);
    const folio = Math.floor(40000 + Math.random() * 20000);

    const sale: SaleTransaction = {
      id: `sale-${Date.now()}`,
      saleNumber,
      timestamp: new Date().toLocaleTimeString('es-CL'),
      dteType,
      dteFolio: folio,
      items: [...cart],
      subtotalNeto: neto,
      iva,
      total: totalAmount,
      totalCost: cart.reduce((acc, i) => acc + i.product.costPrice * i.quantity, 0),
      profit: totalAmount - cart.reduce((acc, i) => acc + i.product.costPrice * i.quantity, 0),
      payments: [
        {
          method: paymentMethod,
          amount: totalAmount,
          tendered: paymentMethod === 'efectivo' ? tenderedCash : totalAmount,
          change: paymentMethod === 'efectivo' ? cashChange : 0,
        },
      ],
      cashierName: 'Diego Vergara (Caja 01)',
      customerRut: 'Consumidor Final',
    };

    // Decrement local inventory stock
    setProducts((prev) =>
      prev.map((p) => {
        const cartItem = cart.find((i) => i.product.id === p.id);
        if (cartItem) {
          return { ...p, stockCurrent: Math.max(0, p.stockCurrent - cartItem.quantity) };
        }
        return p;
      })
    );

    setCompletedSale(sale);
    setIsPaymentModalOpen(false);
    setCart([]);
    setDiscountTotal(0);
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col lg:flex-row gap-4">
      
      {/* LEFT: Fast Catalog & Barcode Scanner Area */}
      <div className="flex-1 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-4 overflow-hidden">
        
        {/* Barcode & Search Controls */}
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          
          {/* Barcode scanner input */}
          <form onSubmit={handleBarcodeSubmit} className="relative flex-1">
            <Barcode className="w-5 h-5 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={barcodeInputRef}
              type="text"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              placeholder="Escanear código de barra (EAN-13 / SKU)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-mono"
            />
          </form>

          {/* Text Search */}
          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre o marca..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none mb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat === 'ALL' ? 'Todos los Productos' : cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 pr-1">
          {filteredProducts.map((p) => {
            const isOutOfStock = p.stockCurrent <= 0;
            return (
              <button
                key={p.id}
                disabled={isOutOfStock}
                onClick={() => addToCart(p)}
                className={`flex flex-col justify-between p-3 rounded-xl border text-left transition-all ${
                  isOutOfStock
                    ? 'bg-slate-950/60 border-red-900/40 opacity-60 cursor-not-allowed'
                    : 'bg-slate-950 border-slate-800 hover:border-cyan-500/80 hover:shadow-lg hover:shadow-cyan-500/10 active:scale-95'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                    <span className="font-mono">{p.sku}</span>
                    <span className={`px-1.5 py-0.5 rounded font-bold ${
                      isOutOfStock
                        ? 'bg-red-500/20 text-red-400'
                        : p.stockCurrent <= p.stockMinimum
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {p.stockCurrent} un.
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-100 line-clamp-2 leading-tight">
                    {p.name}
                  </h4>
                  <div className="text-[10px] text-slate-400 mt-0.5">{p.brand}</div>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <span className="text-sm font-black text-cyan-400">
                    ${p.sellingPrice.toLocaleString('es-CL')}
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-cyan-500 hover:text-white transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Fast Shopping Cart & Cashier Checkout */}
      <div className="w-full lg:w-96 flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-4">
        
        {/* Cart Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center">
              <Receipt className="w-4 h-4 mr-1.5 text-cyan-400" />
              Ticket de Venta (Caja 01)
            </h3>
            <span className="text-[11px] text-slate-400">
              {cart.reduce((acc, i) => acc + i.quantity, 0)} ítems cargados
            </span>
          </div>
          {cart.length > 0 && (
            <button
              onClick={() => setCart([])}
              className="text-[11px] text-red-400 hover:text-red-300 font-semibold"
            >
              Vaciar
            </button>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/80 my-2 pr-1">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center py-12">
              <Barcode className="w-10 h-10 mb-2 stroke-1 text-slate-600" />
              <p className="text-xs font-medium">Escanea o haz clic en un producto para iniciar la venta.</p>
              <span className="text-[10px] text-slate-600 mt-1">Soporta pistola lectora USB y Bluetooth</span>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="py-2.5 flex items-center justify-between text-xs">
                <div className="flex-1 pr-2">
                  <div className="font-semibold text-slate-200 line-clamp-1">{item.product.name}</div>
                  <div className="text-[10px] text-slate-400">
                    ${item.unitPrice.toLocaleString('es-CL')} c/u
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center space-x-1.5 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800">
                  <button
                    onClick={() => updateQuantity(item.product.id, -1)}
                    className="text-slate-400 hover:text-white"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center font-bold text-white text-xs">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, 1)}
                    className="text-slate-400 hover:text-white"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <div className="w-20 text-right font-bold text-cyan-400 pl-2">
                  ${item.subtotal.toLocaleString('es-CL')}
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-slate-500 hover:text-red-400 ml-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Totals & Tax Breakdown */}
        <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-400">
            <span>Subtotal Neto</span>
            <span className="font-mono">${neto.toLocaleString('es-CL')}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>IVA (19% SII)</span>
            <span className="font-mono">${iva.toLocaleString('es-CL')}</span>
          </div>
          {discountTotal > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>Descuento Aplicado</span>
              <span className="font-mono">-${discountTotal.toLocaleString('es-CL')}</span>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-2 border-t border-slate-800/80 text-white">
            <span className="text-sm font-bold">TOTAL A COBRAR</span>
            <span className="text-2xl font-black text-cyan-400 font-mono">
              ${totalAmount.toLocaleString('es-CL')}
            </span>
          </div>
        </div>

        {/* Charge Button */}
        <button
          disabled={cart.length === 0}
          onClick={handleOpenPayment}
          className={`w-full mt-4 py-3 rounded-xl font-black text-sm flex items-center justify-center space-x-2 transition-all ${
            cart.length === 0
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white shadow-lg shadow-emerald-500/25 active:scale-[0.98]'
          }`}
        >
          <span>Cobrar Ticket (F8)</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>

      {/* MODAL: Payment & Chilean DTE Settlement */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button
              onClick={() => setIsPaymentModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-black text-white mb-1">
              Finalizar Venta & Pago
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Selecciona el tipo de documento tributario y medio de pago.
            </p>

            {/* DTE Selector */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setDteType('boleta_electronica')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                  dteType === 'boleta_electronica'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                Boleta Electrónica (39)
              </button>
              <button
                type="button"
                onClick={() => setDteType('factura')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                  dteType === 'factura'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                Factura con RUT (33)
              </button>
            </div>

            {/* Total Display */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center mb-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total a Pagar</span>
              <div className="text-3xl font-black text-emerald-400 font-mono mt-1">
                ${totalAmount.toLocaleString('es-CL')}
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                { id: 'efectivo', label: 'Efectivo', icon: Banknote },
                { id: 'debito', label: 'Débito', icon: CreditCard },
                { id: 'credito', label: 'Crédito', icon: CreditCard },
                { id: 'transferencia', label: 'Transf.', icon: Split },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      paymentMethod === m.id
                        ? 'bg-cyan-500 text-white border-cyan-400 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 mb-1" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Cash Tendered & Change Section (if cash) */}
            {paymentMethod === 'efectivo' && (
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-3 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Billetes Rápidos:</span>
                  <div className="flex space-x-1.5">
                    {quickBills.map((bill) => (
                      <button
                        key={bill}
                        onClick={() => setTenderedCash(bill)}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-mono font-bold"
                      >
                        ${bill.toLocaleString('es-CL')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1">Monto Entregado:</label>
                    <input
                      type="number"
                      value={tenderedCash || ''}
                      onChange={(e) => setTenderedCash(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Vuelto al Cliente:</label>
                    <div className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-emerald-400 font-mono text-sm font-black">
                      ${cashChange.toLocaleString('es-CL')}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Confirm Checkout Button */}
            <button
              onClick={handleCompleteSale}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Emitir Boleta y Registrar Venta</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL: Chilean Thermal Receipt & SII Verification */}
      {completedSale && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative text-center">
            
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3 className="text-base font-bold text-white">¡Venta Exitosa!</h3>
            <p className="text-xs text-slate-400 mb-4">
              Transmitida en tiempo real al SII y al Data Lake Nacional.
            </p>

            {/* Thermal Slip Simulation */}
            <div className="thermal-receipt p-4 text-left rounded-lg max-h-72 overflow-y-auto mb-4 font-mono text-xs">
              <div className="text-center font-bold">
                WEBPOS AI - CHILE<br />
                RUT: 76.192.834-5<br />
                BOTILLERIA EL TREBOL<br />
                Av. Providencia 1420<br />
                --------------------------------<br />
                BOLETA ELECTRONICA N: {completedSale.dteFolio}<br />
                --------------------------------
              </div>
              <div className="text-[11px] my-2">
                Fecha: {completedSale.timestamp}<br />
                Cajero: {completedSale.cashierName}<br />
              </div>
              <div className="border-t border-b border-black py-1 my-1">
                {completedSale.items.map((i) => (
                  <div key={i.product.id} className="flex justify-between text-[11px]">
                    <span>{i.product.name.substring(0, 16)} x{i.quantity}</span>
                    <span>${i.subtotal.toLocaleString('es-CL')}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-0.5 text-[11px] pt-1">
                <div className="flex justify-between">
                  <span>NETO:</span>
                  <span>${completedSale.subtotalNeto.toLocaleString('es-CL')}</span>
                </div>
                <div className="flex justify-between">
                  <span>IVA 19%:</span>
                  <span>${completedSale.iva.toLocaleString('es-CL')}</span>
                </div>
                <div className="flex justify-between font-bold text-xs pt-1 border-t border-black">
                  <span>TOTAL:</span>
                  <span>${completedSale.total.toLocaleString('es-CL')}</span>
                </div>
                <div className="flex justify-between">
                  <span>PAGADO ({completedSale.payments[0].method.toUpperCase()}):</span>
                  <span>${(completedSale.payments[0].tendered || completedSale.total).toLocaleString('es-CL')}</span>
                </div>
                <div className="flex justify-between">
                  <span>VUELTO:</span>
                  <span>${(completedSale.payments[0].change || 0).toLocaleString('es-CL')}</span>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-dashed border-black text-center text-[10px]">
                [ TIMBRE ELECTRONICO SII ]<br />
                Res. 80 de 2014 - Verifique documento en www.sii.cl
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center space-x-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir Ticket</span>
              </button>
              <button
                onClick={() => setCompletedSale(null)}
                className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold"
              >
                Nueva Venta
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
