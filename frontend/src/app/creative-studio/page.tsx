'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Palette, 
  Tag, 
  Camera, 
  Video, 
  Store, 
  Sparkles, 
  Download, 
  Share2, 
  Printer, 
  Copy, 
  RefreshCw, 
  Play, 
  Pause, 
  RotateCcw,
  CheckCircle2,
  Wand2,
  Send
} from 'lucide-react';
import { REAL_INVENTORY_PRODUCTS } from '@/lib/realInventory2026';

type CreativeMode = 'flyer' | 'photo' | 'video' | 'logo' | 'chat';
type OutputFormat = 'story' | 'square' | 'poster';

export default function CreativeStudioPage() {
  const [mode, setMode] = useState<CreativeMode>('flyer');
  const [format, setFormat] = useState<OutputFormat>('story');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [storeName, setStoreName] = useState('Minimarket Don Tito');
  const [storeSlogan, setStoreSlogan] = useState('Calidad y cercanía en tu barrio');
  const [headline, setHeadline] = useState('¡OFERTÓN IMPERDIBLE DE FIN DE SEMANA!');
  const [promoType, setPromoType] = useState('OFERTÓN DEL DÍA');
  const [badgeText, setBadgeText] = useState('-20% DCTO');
  const [regularPrice, setRegularPrice] = useState(2500);
  const [offerPrice, setOfferPrice] = useState(1990);
  const [visualStyle, setVisualStyle] = useState('retail_red_yellow');
  const [phoneCta, setPhoneCta] = useState('+56 9 8765 4321');
  const [showQr, setShowQr] = useState(true);
  const [showBadge, setShowBadge] = useState(true);
  const [logoStyle, setLogoStyle] = useState('awning_ribbon');
  const [logoMockup, setLogoMockup] = useState<'logo_only' | 'facade' | 'apron' | 'receipt'>('facade');
  
  // Video player simulation state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [copiedText, setCopiedText] = useState(false);
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'assistant'; text: string }>>([
    {
      sender: 'assistant',
      text: '¡Hola! Soy tu Agente Creativo IA. Puedo generar fotos de tus productos, videos publicitarios para tus estados de WhatsApp, afiches listos para imprimir y logos para tu negocio. ¿En qué te ayudo hoy?'
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize with first real product
  useEffect(() => {
    if (REAL_INVENTORY_PRODUCTS && REAL_INVENTORY_PRODUCTS.length > 0 && !selectedProductId) {
      const p = REAL_INVENTORY_PRODUCTS[0];
      setSelectedProductId(p.id);
      setRegularPrice(p.price);
      setOfferPrice(Math.max(100, Math.round((p.price * 0.8) / 10) * 10));
      setHeadline(`¡OFERTÓN EN ${p.name.toUpperCase()}!`);
    }
  }, [selectedProductId]);

  const currentProduct = REAL_INVENTORY_PRODUCTS.find((p) => p.id === selectedProductId) || REAL_INVENTORY_PRODUCTS[0] || {
    id: 'prod-default',
    name: 'Coca Cola 1.5L Original',
    brand: 'Coca-Cola',
    category: 'Gaseosas & Refrescos',
    price: 2500
  };

  const handleProductChange = (pId: string) => {
    setSelectedProductId(pId);
    const p = REAL_INVENTORY_PRODUCTS.find((x) => x.id === pId);
    if (p) {
      setRegularPrice(p.price);
      const discPrice = Math.max(100, Math.round((p.price * 0.8) / 10) * 10);
      setOfferPrice(discPrice);
      setHeadline(`¡OFERTÓN EN ${p.name.toUpperCase()}!`);
    }
  };

  // Video playback loop
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 15) return 0;
          return Number((prev + 0.1).toFixed(1));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Canvas drawing effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    if (mode === 'flyer' || mode === 'chat') {
      // Draw Flyer
      const grad = ctx.createLinearGradient(0, 0, w, h);
      if (visualStyle === 'neon_cyber') {
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(1, '#020617');
      } else if (visualStyle === 'rustic_wood') {
        grad.addColorStop(0, '#3f2212');
        grad.addColorStop(1, '#1e1008');
      } else {
        grad.addColorStop(0, '#991b1b');
        grad.addColorStop(0.5, '#b91c1c');
        grad.addColorStop(1, '#7f1d1d');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Frame
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 14;
      ctx.strokeRect(28, 28, w - 56, h - 56);

      // Store Title
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(storeName.toUpperCase(), w / 2, 110);

      ctx.fillStyle = '#fde047';
      ctx.font = '600 24px sans-serif';
      ctx.fillText(storeSlogan, w / 2, 150);

      // Ribbon
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(48, 180, w - 96, 90);
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 36px sans-serif';
      ctx.fillText(headline, w / 2, 238);

      // Product Silhouette
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(w / 2 - 70, h * 0.35, 140, 240);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 22px sans-serif';
      ctx.fillText(currentProduct.brand.toUpperCase(), w / 2, h * 0.44);

      // Product Name
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 40px sans-serif';
      ctx.fillText(currentProduct.name.toUpperCase(), w / 2, h * 0.65);

      // Prices
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 28px monospace';
      ctx.fillText(`Antes: $${regularPrice.toLocaleString('es-CL')}`, w / 2, h * 0.74);

      ctx.fillStyle = '#fde047';
      ctx.font = '900 84px sans-serif';
      ctx.fillText(`$${offerPrice.toLocaleString('es-CL')}`, w / 2, h * 0.82);

      // Bottom bar
      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.fillRect(48, h - 160, w - 96, 110);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 24px sans-serif';
      ctx.fillText(`¡PIDE POR WHATSAPP! ${phoneCta}`, w / 2, h - 95);

    } else if (mode === 'photo') {
      // Draw Photo Packshot
      const grad = ctx.createRadialGradient(w / 2, h * 0.45, 60, w / 2, h * 0.45, w * 0.8);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.6, '#f1f5f9');
      grad.addColorStop(1, '#94a3b8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Floor shadow
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.75, 180, 30, 0, 0, Math.PI * 2);
      ctx.fill();

      // Product Bottle
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(w / 2 - 80, h * 0.28, 160, 340);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(currentProduct.brand.toUpperCase(), w / 2, h * 0.45);
      ctx.fillText(currentProduct.name.slice(0, 16), w / 2, h * 0.52);

      // Badge
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(50, 50, 340, 80);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 16px monospace';
      ctx.fillText('STUDIO FOTOGRÁFICO 4K', 220, 85);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 20px sans-serif';
      ctx.fillText(currentProduct.name.slice(0, 18), 220, 112);

    } else if (mode === 'video') {
      // Draw Video Storyboard Frame
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 0, w, h);

      // Scene indicator
      ctx.fillStyle = '#fde047';
      ctx.font = '900 56px sans-serif';
      ctx.textAlign = 'center';

      if (currentTime < 4) {
        ctx.fillText('¡ATENCIÓN VECINOS!', w / 2, h * 0.35);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 32px sans-serif';
        ctx.fillText('Llegó el ofertón de la semana', w / 2, h * 0.42);
      } else if (currentTime < 8) {
        ctx.fillText(currentProduct.name.toUpperCase(), w / 2, h * 0.35);
        ctx.fillStyle = '#f59e0b';
        ctx.font = '900 36px sans-serif';
        ctx.fillText('Llévalo con 20% de descuento', w / 2, h * 0.42);
      } else if (currentTime < 12) {
        ctx.fillText(`$${offerPrice.toLocaleString('es-CL')} CLP`, w / 2, h * 0.40);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 28px sans-serif';
        ctx.fillText('¡PRECIO BOMBA SOLO POR HOY!', w / 2, h * 0.48);
      } else {
        ctx.fillText('¡PÍDELO POR WHATSAPP!', w / 2, h * 0.35);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '800 32px monospace';
        ctx.fillText(phoneCta, w / 2, h * 0.44);
      }

      // Progress bar at top
      ctx.fillStyle = '#475569';
      ctx.fillRect(40, 40, w - 80, 8);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(40, 40, (w - 80) * (currentTime / 15), 8);

    } else if (mode === 'logo') {
      // Draw Logo
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      // Emblem
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 280, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 10;
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.font = '900 64px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🏪', w / 2, h / 2 - 80);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 48px sans-serif';
      ctx.fillText(storeName.toUpperCase(), w / 2, h / 2 + 10);

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(w / 2 - 200, h / 2 + 50, 400, 46);
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 20px sans-serif';
      ctx.fillText(storeSlogan.toUpperCase(), w / 2, h / 2 + 80);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 18px monospace';
      ctx.fillText('★ COMERCIO DE BARRIO CHILENO ★', w / 2, h / 2 + 150);
    }

  }, [mode, visualStyle, storeName, storeSlogan, headline, currentProduct, regularPrice, offerPrice, phoneCta, currentTime, logoMockup]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `webpos-${mode}-${currentProduct.name.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleShareWhatsApp = () => {
    const msg = `🛒 *¡OFERTÓN EN ${storeName.toUpperCase()}!* 🛒%0A%0A` +
      `🔥 *${headline}*%0A` +
      `📦 Producto: *${currentProduct.name}*%0A` +
      `💰 Antes: ~$${regularPrice.toLocaleString('es-CL')}~%0A` +
      `💥 *AHORA: $${offerPrice.toLocaleString('es-CL')} CLP* (${badgeText})%0A%0A` +
      `📍 Pídelo al WhatsApp: ${phoneCta}%0A` +
      `✨ _${storeSlogan}_`;
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const q = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { sender: 'user', text: q }]);

    setTimeout(() => {
      let resp = '¡Listo! He actualizado los parámetros de diseño y el render visual según tu solicitud.';
      const lower = q.toLowerCase();
      if (lower.includes('logo')) {
        setMode('logo');
        resp = 'He generado una propuesta de logotipo con emblema comercial y estilo tradicional para tu almacén.';
      } else if (lower.includes('video') || lower.includes('reel') || lower.includes('tiktok')) {
        setMode('video');
        setIsPlaying(true);
        resp = 'Inicié la producción del video publicitario con guion comercial de 15 segundos y animación en formato 9:16.';
      } else if (lower.includes('foto') || lower.includes('estudio')) {
        setMode('photo');
        resp = 'Generé la fotografía de producto con fondo neutro de estudio e iluminación de catálogo e-commerce.';
      } else {
        setMode('flyer');
        resp = 'He diseñado un afiche promocional de alto impacto con precios gigantes y formato listo para compartir en WhatsApp.';
      }

      setChatMessages((prev) => [...prev, { sender: 'assistant', text: resp }]);
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-amber-950/20 to-purple-950/30 border border-amber-500/30 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/30 flex-shrink-0">
              <Palette className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Studio Creativo IA</h1>
                <span className="px-2.5 py-0.5 text-xs font-black uppercase rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">Marketing Almacenero</span>
              </div>
              <p className="text-sm text-slate-300 mt-1">
                Genera fotos profesionales de productos, videos publicitarios, flyers y logos listos para imprimir o vender por WhatsApp.
              </p>
            </div>
          </div>

          {/* Mode Switchers */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setMode('flyer')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                mode === 'flyer' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Flyers & Afiches</span>
            </button>

            <button
              onClick={() => setMode('photo')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                mode === 'photo' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span>Fotos de Producto</span>
            </button>

            <button
              onClick={() => setMode('video')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                mode === 'video' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-rose-400" />
              <span>Videos Publicitarios</span>
            </button>

            <button
              onClick={() => setMode('logo')}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                mode === 'logo' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Store className="w-3.5 h-3.5 text-purple-400" />
              <span>Creador de Logos</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Wand2 className="w-4 h-4 text-amber-400" />
              <span>Personalizar Diseño</span>
            </h3>

            {/* Product Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">Producto del Inventario</label>
              <select
                value={selectedProductId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
              >
                {REAL_INVENTORY_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — ${p.price.toLocaleString('es-CL')} ({p.brand})
                  </option>
                ))}
              </select>
            </div>

            {/* Store details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Nombre del Almacén</label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Slogan / Barrio</label>
                <input
                  type="text"
                  value={storeSlogan}
                  onChange={(e) => setStoreSlogan(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs"
                />
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-300">Titular de Oferta</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-bold"
              />
            </div>

            {/* Prices */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Precio Normal (CLP)</label>
                <input
                  type="number"
                  value={regularPrice}
                  onChange={(e) => setRegularPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-slate-300 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-amber-300">Precio Oferta</label>
                <input
                  type="number"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-amber-500/60 rounded-xl text-amber-300 text-xs font-mono font-bold"
                />
              </div>
            </div>

            {/* Visual Style */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-300">Estilo Visual</label>
              <select
                value={visualStyle}
                onChange={(e) => setVisualStyle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs"
              >
                <option value="retail_red_yellow">🔥 Retail Chileno (Rojo y Amarillo)</option>
                <option value="minimal_studio">📸 Estudio Blanco Minimalista</option>
                <option value="rustic_wood">🪵 Mostrador de Madera Almacén</option>
                <option value="neon_cyber">⚡ Botillería Cyber Neón</option>
              </select>
            </div>

            {/* Phone WhatsApp CTA */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-300">Teléfono / WhatsApp</label>
              <input
                type="text"
                value={phoneCta}
                onChange={(e) => setPhoneCta(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs"
              />
            </div>

            {/* Video Controls if mode === 'video' */}
            {mode === 'video' && (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-9 h-9 rounded-xl bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center font-bold"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <button
                    onClick={() => { setIsPlaying(false); setCurrentTime(0); }}
                    className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono text-slate-300">{currentTime.toFixed(1)}s / 15s</span>
                </div>
              </div>
            )}

            {/* Export Toolbar */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={handleDownload}
                className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs flex items-center justify-center space-x-1.5 shadow-md shadow-amber-500/20"
              >
                <Download className="w-4 h-4" />
                <span>Descargar PNG</span>
              </button>
              <button
                onClick={handleShareWhatsApp}
                className="px-3 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5"
              >
                <Share2 className="w-4 h-4" />
                <span>Enviar WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Canvas Preview & Chat */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Vista Previa en Tiempo Real</span>
              </span>
              <span className="text-xs font-mono text-amber-300">1080 x 1920 HD</span>
            </div>

            <div className="relative w-full max-w-[420px] aspect-[9/16] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center shadow-2xl">
              <canvas
                ref={canvasRef}
                width={1080}
                height={1920}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Assistant Chat Panel */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold text-white">Chatear con el Asistente Creativo</h4>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 max-h-40 overflow-y-auto space-y-2 text-xs">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-xl ${
                    msg.sender === 'user'
                      ? 'bg-amber-950/40 text-amber-200 ml-4 border border-amber-800/80'
                      : 'bg-slate-900 text-slate-200 mr-4 border border-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                placeholder="Pídele un flyer, foto de producto, video o logo..."
                className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={handleSendChat}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-bold text-xs rounded-xl flex items-center space-x-1"
              >
                <span>Enviar</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
