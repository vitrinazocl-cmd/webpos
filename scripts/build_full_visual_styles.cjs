const fs = require('fs');

const visualStylesList = [
  { id: 'retail_red_yellow', name: '🔥 1. Retail Chileno Alto Impacto (Rojo & Amarillo Líder/Mayorista)', effect: 'sunburst', bg: ['#991b1b', '#b91c1c', '#7f1d1d'], frame: '#fbbf24', frameInner: '#f59e0b', title: '#ffffff', slogan: '#fde047', ribbon: ['#f59e0b', '#d97706'], ribbonText: '#0f172a', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#991b1b', '#7f1d1d', '#450a0a'], podium: ['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.6)'] },
  { id: 'minimal_studio', name: '📸 2. Estudio Blanco Minimalista (Fotografía Packshot 4K)', effect: 'clean_studio', bg: ['#f8fafc', '#e2e8f0', '#cbd5e1'], frame: '#94a3b8', frameInner: '#cbd5e1', title: '#0f172a', slogan: '#475569', ribbon: ['#0f172a', '#1e293b'], ribbonText: '#ffffff', prodName: '#0f172a', brandTag: '#0284c7', photoBg: ['#ffffff', '#f1f5f9', '#94a3b8'], podium: ['rgba(15,23,42,0.08)', 'rgba(15,23,42,0.35)'] },
  { id: 'rustic_wood', name: '🪵 3. Mostrador de Madera Almacén de Barrio (Cálido & Tradicional)', effect: 'wood_planks', bg: ['#3f2212', '#27140b', '#180a04'], frame: '#f59e0b', frameInner: '#d97706', title: '#ffedd5', slogan: '#fed7aa', ribbon: ['#b45309', '#78350f'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fbbf24', photoBg: ['#522d17', '#341a0b', '#1c0c05'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)'] },
  { id: 'neon_cyber', name: '⚡ 4. Botillería Cyber Neón (Nocturno, Glow Cyan & Magenta)', effect: 'neon_grid', bg: ['#030712', '#0f172a', '#020617'], frame: '#06b6d4', frameInner: '#ec4899', title: '#ffffff', slogan: '#38bdf8', ribbon: ['#ec4899', '#be185d'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#06b6d4', photoBg: ['#1e1b4b', '#0f172a', '#020617'], podium: ['rgba(6,182,212,0.15)', 'rgba(236,72,153,0.35)'] },
  { id: 'fresh_ice', name: '🧊 5. Frescura Helada & Condensación (Cubos de Hielo & Cristal)', effect: 'ice_bubbles', bg: ['#0284c7', '#0369a1', '#082f49'], frame: '#7dd3fc', frameInner: '#38bdf8', title: '#ffffff', slogan: '#e0f2fe', ribbon: ['#38bdf8', '#0284c7'], ribbonText: '#082f49', prodName: '#ffffff', brandTag: '#7dd3fc', photoBg: ['#e0f2fe', '#bae6fd', '#0284c7'], podium: ['rgba(2,132,199,0.2)', 'rgba(8,47,73,0.6)'] },
  { id: 'chalkboard', name: '✍️ 6. Pizarra Tradicional de Tiza (Cafetería Rústica & Bar)', effect: 'chalk_dust', bg: ['#1c1917', '#141210', '#0c0a09'], frame: '#e7e5e4', frameInner: '#d6d3d1', title: '#ffffff', slogan: '#fef08a', ribbon: ['#fef08a', '#facc15'], ribbonText: '#1c1917', prodName: '#ffffff', brandTag: '#fef08a', photoBg: ['#292524', '#1c1917', '#0c0a09'], podium: ['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.8)'] },
  { id: 'feria_popular', name: '🎪 7. Puesto de Feria Libre Chilena (Toldo Multicolor & Cajones)', effect: 'sunburst', bg: ['#c2410c', '#9a3412', '#7c2d12'], frame: '#fde047', frameInner: '#ea580c', title: '#ffffff', slogan: '#fef08a', ribbon: ['#ea580c', '#c2410c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#ea580c', '#9a3412', '#431407'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)'] },
  { id: 'gourmet_black_gold', name: '🍷 8. Cava de Lujo & Gourmet (Negro Mate & Oro Pulido)', effect: 'bokeh_gold', bg: ['#09090b', '#18181b', '#000000'], frame: '#fbbf24', frameInner: '#d97706', title: '#ffffff', slogan: '#fde047', ribbon: ['#f59e0b', '#b45309'], ribbonText: '#000000', prodName: '#ffffff', brandTag: '#fbbf24', photoBg: ['#18181b', '#09090b', '#000000'], podium: ['rgba(251,191,36,0.1)', 'rgba(0,0,0,0.85)'] },
  { id: 'supermarket_aisle', name: '🛒 9. Pasillo de Supermercado Iluminado (Góndolas & Linóleo)', effect: 'clean_studio', bg: ['#0369a1', '#0284c7', '#075985'], frame: '#38bdf8', frameInner: '#fde047', title: '#ffffff', slogan: '#fde047', ribbon: ['#f59e0b', '#d97706'], ribbonText: '#0f172a', prodName: '#ffffff', brandTag: '#fef08a', photoBg: ['#f8fafc', '#e2e8f0', '#94a3b8'], podium: ['rgba(15,23,42,0.1)', 'rgba(15,23,42,0.4)'] },
  { id: 'warm_bakery', name: '🥖 10. Panadería Calientita & Horno a la Leña (Harina & Espigas)', effect: 'wood_planks', bg: ['#7c2d12', '#541c09', '#3b1204'], frame: '#fed7aa', frameInner: '#f97316', title: '#fff7ed', slogan: '#fed7aa', ribbon: ['#ea580c', '#c2410c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fdba74', photoBg: ['#9a3412', '#541c09', '#270c03'], podium: ['rgba(0,0,0,0.25)', 'rgba(0,0,0,0.65)'] },
  { id: 'butcher_marble', name: '🥩 11. Carnicería & Mármol Blanco Tradicional (Cuchillos & Gancho)', effect: 'clean_studio', bg: ['#881337', '#4c0519', '#27030d'], frame: '#fecdd3', frameInner: '#e11d48', title: '#ffffff', slogan: '#fecdd3', ribbon: ['#e11d48', '#be123c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fda4af', photoBg: ['#ffffff', '#f8fafc', '#cbd5e1'], podium: ['rgba(136,19,55,0.15)', 'rgba(76,5,25,0.45)'] },
  { id: 'beach_summer', name: '🏖️ 12. Terraza de Verano & Playa Chilena (Arena Dorada & Mar)', effect: 'waves_ocean', bg: ['#0284c7', '#0ea5e9', '#0369a1'], frame: '#fde047', frameInner: '#38bdf8', title: '#ffffff', slogan: '#fef08a', ribbon: ['#f59e0b', '#d97706'], ribbonText: '#0f172a', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#38bdf8', '#0284c7', '#075985'], podium: ['rgba(253,224,71,0.2)', 'rgba(2,132,199,0.5)'] },
  { id: 'asado_parrilla', name: '🍖 13. Quincho & Asado de Domingo (Brasas Ardientes & Fuego)', effect: 'embers_fire', bg: ['#450a0a', '#290606', '#140303'], frame: '#f97316', frameInner: '#ef4444', title: '#ffffff', slogan: '#fed7aa', ribbon: ['#dc2626', '#b91c1c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#f97316', photoBg: ['#7f1d1d', '#450a0a', '#1a0404'], podium: ['rgba(239,68,68,0.2)', 'rgba(0,0,0,0.8)'] },
  { id: 'pop_art_comic', name: '💥 14. Pop Art Cómic Explosivo (Viñeta Retro & Puntos Ben-Day)', effect: 'comic_dots', bg: ['#e11d48', '#be123c', '#881337'], frame: '#facc15', frameInner: '#000000', title: '#ffffff', slogan: '#fde047', ribbon: ['#facc15', '#eab308'], ribbonText: '#000000', prodName: '#ffffff', brandTag: '#facc15', photoBg: ['#facc15', '#f59e0b', '#d97706'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)'] },
  { id: 'botanical_garden', name: '🌿 15. Jardín Botánico & Follaje Tropical (Hojas Verdes Naturales)', effect: 'nature_leaves', bg: ['#14532d', '#0f3d20', '#052e16'], frame: '#86efac', frameInner: '#4ade80', title: '#ffffff', slogan: '#bbf7d0', ribbon: ['#16a34a', '#15803d'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#86efac', photoBg: ['#166534', '#14532d', '#052e16'], podium: ['rgba(22,163,74,0.15)', 'rgba(5,46,22,0.6)'] },
  { id: 'sunset_patagonia', name: '🌄 16. Atardecer Patagónico (Cielo Naranja Fuego & Cordillera)', effect: 'vibrant_gradient', bg: ['#c2410c', '#9a3412', '#4c0519'], frame: '#fde047', frameInner: '#fb923c', title: '#ffffff', slogan: '#fef08a', ribbon: ['#f97316', '#ea580c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#ea580c', '#c2410c', '#7c2d12'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.75)'] },
  { id: 'fast_food_diner', name: '🍔 17. Fuente de Soda & Diner Retro 80s (Cuadriculado & Neón)', effect: 'checker_retro', bg: ['#dc2626', '#b91c1c', '#7f1d1d'], frame: '#fef08a', frameInner: '#ffffff', title: '#ffffff', slogan: '#fde047', ribbon: ['#facc15', '#eab308'], ribbonText: '#0f172a', prodName: '#ffffff', brandTag: '#fef08a', photoBg: ['#ef4444', '#dc2626', '#991b1b'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)'] },
  { id: 'industrial_concrete', name: '🏗️ 18. Concreto Industrial & Loft Urbano (Pared de Hormigón)', effect: 'clean_studio', bg: ['#334155', '#1e293b', '#0f172a'], frame: '#eab308', frameInner: '#94a3b8', title: '#ffffff', slogan: '#fde047', ribbon: ['#eab308', '#ca8a04'], ribbonText: '#0f172a', prodName: '#ffffff', brandTag: '#eab308', photoBg: ['#475569', '#334155', '#1e293b'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.75)'] },
  { id: 'picnic_spring', name: '🧺 19. Picnic Primaveral & Césped Verde (Mantel a Cuadros)', effect: 'nature_leaves', bg: ['#15803d', '#166534', '#0f3d20'], frame: '#fef08a', frameInner: '#ffffff', title: '#ffffff', slogan: '#fde047', ribbon: ['#dc2626', '#b91c1c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fef08a', photoBg: ['#22c55e', '#16a34a', '#15803d'], podium: ['rgba(220,38,38,0.2)', 'rgba(0,0,0,0.5)'] },
  { id: 'coffee_espresso', name: '☕ 20. Coffee Bar & Granos de Café Tostado (Madera Noble)', effect: 'wood_planks', bg: ['#3b1d11', '#231109', '#140905'], frame: '#f59e0b', frameInner: '#d97706', title: '#fff7ed', slogan: '#fed7aa', ribbon: ['#b45309', '#78350f'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fbbf24', photoBg: ['#451a03', '#3b1d11', '#1f0f08'], podium: ['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)'] },
  { id: 'pastel_sweet', name: '🍦 21. Dulcería & Heladería Pastel (Tonos Rosa, Menta & Vainilla)', effect: 'soft_glow', bg: ['#831843', '#500724', '#280412'], frame: '#fbcfe8', frameInner: '#99f6e4', title: '#ffffff', slogan: '#fbcfe8', ribbon: ['#f472b6', '#db2777'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fbcfe8', photoBg: ['#fdf2f8', '#fce7f3', '#fbcfe8'], podium: ['rgba(244,114,182,0.2)', 'rgba(219,39,119,0.4)'] },
  { id: 'cyber_matrix', name: '🟢 22. Matrix & Data Center Verde Flúor (Código Binario)', effect: 'matrix_code', bg: ['#022c22', '#064e3b', '#021a14'], frame: '#34d399', frameInner: '#10b981', title: '#ffffff', slogan: '#6ee7b7', ribbon: ['#10b981', '#059669'], ribbonText: '#022c22', prodName: '#ffffff', brandTag: '#34d399', photoBg: ['#064e3b', '#022c22', '#01120e'], podium: ['rgba(52,211,153,0.25)', 'rgba(2,44,34,0.7)'] },
  { id: 'fiesta_chilena', name: '🇨🇱 23. Fonda Dieciochera & Ramada (Guirnaldas Tricolor)', effect: 'tricolor_stripes', bg: ['#1e3a8a', '#172554', '#0f172a'], frame: '#ef4444', frameInner: '#ffffff', title: '#ffffff', slogan: '#fde047', ribbon: ['#dc2626', '#b91c1c'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#1e3a8a', '#172554', '#0f172a'], podium: ['rgba(239,68,68,0.3)', 'rgba(30,58,138,0.7)'] },
  { id: 'night_pub', name: '🍺 24. Pub Cervezero & Barra de Roble (Cerveza & Luces Edison)', effect: 'bokeh_gold', bg: ['#27140b', '#180a04', '#0d0402'], frame: '#f59e0b', frameInner: '#d97706', title: '#ffffff', slogan: '#fef08a', ribbon: ['#b45309', '#78350f'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#f59e0b', photoBg: ['#3f2212', '#27140b', '#120703'], podium: ['rgba(245,158,11,0.2)', 'rgba(0,0,0,0.85)'] },
  { id: 'luxury_velvet', name: '👑 25. Terciopelo Azul Real & Joyería (Texturizado de Gala)', effect: 'bokeh_gold', bg: ['#1e1b4b', '#0f0e26', '#08071a'], frame: '#fbbf24', frameInner: '#d97706', title: '#ffffff', slogan: '#fde047', ribbon: ['#fbbf24', '#d97706'], ribbonText: '#0f0e26', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#1e1b4b', '#0f0e26', '#050512'], podium: ['rgba(251,191,36,0.15)', 'rgba(0,0,0,0.85)'] },
  { id: 'kitchen_chef', name: '🍳 26. Cocina de Acero Inoxidable & Chef Pro (Azulejos & Brillo)', effect: 'clean_studio', bg: ['#1e293b', '#0f172a', '#020617'], frame: '#94a3b8', frameInner: '#38bdf8', title: '#ffffff', slogan: '#38bdf8', ribbon: ['#0284c7', '#0369a1'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#38bdf8', photoBg: ['#f8fafc', '#e2e8f0', '#94a3b8'], podium: ['rgba(148,163,184,0.3)', 'rgba(15,23,42,0.6)'] },
  { id: 'vintage_newspaper', name: '📰 27. Papel Kraft & Periódico de Época (Gaceta Retro & Sepia)', effect: 'chalk_dust', bg: ['#451a03', '#2e1002', '#1a0801'], frame: '#fed7aa', frameInner: '#d97706', title: '#ffedd5', slogan: '#fed7aa', ribbon: ['#78350f', '#451a03'], ribbonText: '#ffedd5', prodName: '#ffffff', brandTag: '#fed7aa', photoBg: ['#542509', '#3b1804', '#1f0c02'], podium: ['rgba(0,0,0,0.35)', 'rgba(0,0,0,0.8)'] },
  { id: 'sports_energy', name: '⚡ 28. Gimnasio & Suplementación Alpha (Humo & Láser Verde)', effect: 'neon_grid', bg: ['#09090b', '#000000', '#000000'], frame: '#84cc16', frameInner: '#65a30d', title: '#ffffff', slogan: '#a3e635', ribbon: ['#84cc16', '#65a30d'], ribbonText: '#000000', prodName: '#ffffff', brandTag: '#84cc16', photoBg: ['#18181b', '#09090b', '#000000'], podium: ['rgba(132,204,22,0.2)', 'rgba(0,0,0,0.85)'] },
  { id: 'caleta_marina', name: '🐟 29. Caleta Marina & Muelle Pesquero (Redes & Océano Pacífico)', effect: 'waves_ocean', bg: ['#0c4a6e', '#075985', '#034360'], frame: '#7dd3fc', frameInner: '#38bdf8', title: '#ffffff', slogan: '#e0f2fe', ribbon: ['#0284c7', '#0369a1'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#7dd3fc', photoBg: ['#075985', '#0c4a6e', '#082f49'], podium: ['rgba(56,189,248,0.2)', 'rgba(3,67,96,0.65)'] },
  { id: 'autumn_harvest', name: '🍂 30. Cosecha de Otoño & Valle Central (Hojas Secas & Barricas)', effect: 'nature_leaves', bg: ['#78350f', '#542509', '#351605'], frame: '#fb923c', frameInner: '#d97706', title: '#fff7ed', slogan: '#fed7aa', ribbon: ['#c2410c', '#9a3412'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#fb923c', photoBg: ['#9a3412', '#78350f', '#451a03'], podium: ['rgba(194,65,12,0.25)', 'rgba(0,0,0,0.75)'] },
  { id: 'mexican_cantina', name: '🌮 31. Cantina Mexicana & Fiesta de Colores (Papel Picado)', effect: 'sunburst', bg: ['#c2410c', '#9a3412', '#7c2d12'], frame: '#facc15', frameInner: '#4ade80', title: '#ffffff', slogan: '#fef08a', ribbon: ['#16a34a', '#15803d'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#facc15', photoBg: ['#ea580c', '#c2410c', '#7c2d12'], podium: ['rgba(22,163,74,0.2)', 'rgba(0,0,0,0.7)'] },
  { id: 'modern_gradient', name: '🎨 32. Degradado Sunset Moderno (Instagram / TikTok Trendy)', effect: 'vibrant_gradient', bg: ['#ec4899', '#8b5cf6', '#3b82f6'], frame: '#fde047', frameInner: '#ffffff', title: '#ffffff', slogan: '#fde047', ribbon: ['#fde047', '#f59e0b'], ribbonText: '#0f172a', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#ec4899', '#8b5cf6', '#1e1b4b'], podium: ['rgba(236,72,153,0.25)', 'rgba(59,130,246,0.5)'] },
  { id: 'clean_pharmacy', name: '💊 33. Farmacia & Laboratorio Aséptico (Azul Clínico & Blanco)', effect: 'clean_studio', bg: ['#0369a1', '#075985', '#0c4a6e'], frame: '#38bdf8', frameInner: '#ffffff', title: '#ffffff', slogan: '#e0f2fe', ribbon: ['#0284c7', '#0369a1'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#38bdf8', photoBg: ['#f0f9ff', '#e0f2fe', '#bae6fd'], podium: ['rgba(2,132,199,0.15)', 'rgba(12,74,110,0.45)'] },
  { id: 'dark_smoke_whisky', name: '🥃 34. Salón de Whisky & Humo Suave (Cuero Chesterfield & Caoba)', effect: 'bokeh_gold', bg: ['#1c1917', '#0c0a09', '#050404'], frame: '#d97706', frameInner: '#b45309', title: '#fff7ed', slogan: '#fed7aa', ribbon: ['#b45309', '#78350f'], ribbonText: '#ffffff', prodName: '#ffffff', brandTag: '#d97706', photoBg: ['#292524', '#1c1917', '#0c0a09'], podium: ['rgba(217,119,6,0.15)', 'rgba(0,0,0,0.85)'] },
  { id: 'gold_sparkles', name: '✨ 35. Noche de Gala & Destellos Dorados (Bokeh Brillante)', effect: 'bokeh_gold', bg: ['#09090b', '#030712', '#000000'], frame: '#fde047', frameInner: '#f59e0b', title: '#ffffff', slogan: '#fef08a', ribbon: ['#facc15', '#eab308'], ribbonText: '#000000', prodName: '#ffffff', brandTag: '#fde047', photoBg: ['#18181b', '#09090b', '#000000'], podium: ['rgba(253,224,71,0.2)', 'rgba(0,0,0,0.85)'] }
];

const stylesMap = {};
visualStylesList.forEach(s => { stylesMap[s.id] = s; });

let jsMapString = JSON.stringify(stylesMap, null, 2);

let drawFlyerReplacement = `    var VISUAL_STYLES_MAP = ${jsMapString};

    function drawFlyerCanvas(ctx, w, h, d) {
      var vs = VISUAL_STYLES_MAP[d.style] || VISUAL_STYLES_MAP['retail_red_yellow'];

      // Background gradient based on style
      var bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, vs.bg[0]);
      bgGrad.addColorStop(0.5, vs.bg[1]);
      bgGrad.addColorStop(1, vs.bg[2]);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Visual Backdrop Effect
      if (vs.effect === 'sunburst') {
        ctx.save();
        ctx.translate(w / 2, h * 0.48);
        ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
        for (var i = 0; i < 16; i++) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, Math.max(w, h), (i * Math.PI) / 8, (i * Math.PI) / 8 + Math.PI / 16);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if (vs.effect === 'neon_grid') {
        ctx.save();
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.16)';
        ctx.lineWidth = 2;
        for (var gy = 0; gy < h; gy += 70) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        for (var gx = 0; gx < w; gx += 70) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        ctx.restore();
      } else if (vs.effect === 'wood_planks') {
        ctx.save();
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.lineWidth = 4;
        for (var wy = 120; wy < h; wy += 90) {
          ctx.beginPath(); ctx.moveTo(0, wy); ctx.lineTo(w, wy); ctx.stroke();
        }
        ctx.restore();
      } else if (vs.effect === 'ice_bubbles') {
        ctx.save();
        for (var b = 0; b < 24; b++) {
          var bx = ((b * 137) % (w - 80)) + 40;
          var by = ((b * 193) % (h - 80)) + 40;
          var br = (b % 6) * 4 + 6;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (vs.effect === 'bokeh_gold') {
        ctx.save();
        for (var gk = 0; gk < 28; gk++) {
          var kx = ((gk * 149) % (w - 60)) + 30;
          var ky = ((gk * 211) % (h - 60)) + 30;
          var kr = (gk % 5) * 6 + 8;
          ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
          ctx.beginPath(); ctx.arc(kx, ky, kr, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (vs.effect === 'comic_dots') {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        for (var dy = 0; dy < h; dy += 30) {
          for (var dx = 0; dx < w; dx += 30) {
            ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      } else if (vs.effect === 'nature_leaves') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        for (var lv = 0; lv < 14; lv++) {
          var lx = ((lv * 181) % (w - 100)) + 50;
          var ly = ((lv * 223) % (h - 100)) + 50;
          ctx.beginPath();
          ctx.ellipse(lx, ly, 22, 10, lv, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (vs.effect === 'embers_fire') {
        ctx.save();
        for (var em = 0; em < 25; em++) {
          var ex = ((em * 163) % (w - 80)) + 40;
          var ey = h - ((em * 109) % (h * 0.65));
          ctx.fillStyle = (em % 2 === 0) ? 'rgba(249, 115, 22, 0.4)' : 'rgba(239, 68, 68, 0.35)';
          ctx.beginPath(); ctx.arc(ex, ey, (em % 4) + 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (vs.effect === 'tricolor_stripes') {
        ctx.save();
        ctx.fillStyle = 'rgba(239, 68, 68, 0.18)';
        ctx.fillRect(0, 0, w * 0.33, h);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(w * 0.33, 0, w * 0.34, h);
        ctx.fillStyle = 'rgba(30, 58, 138, 0.18)';
        ctx.fillRect(w * 0.67, 0, w * 0.33, h);
        ctx.restore();
      } else if (vs.effect === 'matrix_code') {
        ctx.save();
        ctx.fillStyle = 'rgba(52, 211, 153, 0.2)';
        ctx.font = '14px monospace';
        for (var mx = 20; mx < w; mx += 60) {
          for (var my = 40; my < h; my += 80) {
            ctx.fillText(Math.random() > 0.5 ? '1' : '0', mx, my);
          }
        }
        ctx.restore();
      }

      // Flyer Border Frame
      ctx.save();
      ctx.strokeStyle = vs.frame;
      ctx.lineWidth = 14;
      ctx.strokeRect(28, 28, w - 56, h - 56);
      ctx.strokeStyle = vs.frameInner;
      ctx.lineWidth = 3;
      ctx.strokeRect(38, 38, w - 76, h - 76);
      ctx.restore();

      // Top Header: Store Brand
      ctx.save();
      ctx.fillStyle = vs.title;
      ctx.font = '900 46px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(d.storeName.toUpperCase(), w / 2, 105);

      ctx.fillStyle = vs.slogan;
      ctx.font = '600 24px system-ui, sans-serif';
      ctx.fillText(d.storeSlogan, w / 2, 142);
      ctx.restore();

      // Promotional Headline Banner (Ribbon)
      var bannerY = 175;
      var bannerH = 95;
      ctx.save();
      var ribbonGrad = ctx.createLinearGradient(0, bannerY, 0, bannerY + bannerH);
      ribbonGrad.addColorStop(0, vs.ribbon[0]);
      ribbonGrad.addColorStop(1, vs.ribbon[1]);
      ctx.fillStyle = ribbonGrad;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      ctx.fillRect(48, bannerY, w - 96, bannerH);
      ctx.restore();

      ctx.save();
      ctx.fillStyle = vs.ribbonText;
      ctx.font = '900 36px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(255, 255, 255, 0.3)';
      ctx.shadowBlur = 3;
      ctx.fillText(d.headline, w / 2, bannerY + 60);
      ctx.restore();

      // Central Product Illustration / Packshot Graphic
      var prodCenterY = h * 0.46;
      drawProductPackshotGraphic(ctx, w / 2, prodCenterY, w * 0.6, h * 0.35, d);

      // Product Name & Brand Tag
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = vs.prodName;
      ctx.font = '900 44px system-ui, sans-serif';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
      ctx.shadowBlur = 12;
      wrapText(ctx, d.productName.toUpperCase(), w / 2, h * 0.64, w - 160, 48);

      ctx.fillStyle = vs.brandTag;
      ctx.font = '700 24px monospace';
      ctx.shadowBlur = 0;
      ctx.fillText(d.productBrand.toUpperCase() + ' • ' + d.productCategory.toUpperCase(), w / 2, h * 0.70);
      ctx.restore();

      // Big Starburst Price Badge
      var priceBadgeX = w * 0.74;
      var priceBadgeY = h * 0.52;
      if (d.showBadge) {
        drawStarburstBadge(ctx, priceBadgeX, priceBadgeY, 115, d.badgeText);
      }

      // Price Banner Area
      var priceAreaY = h * 0.73;
      ctx.save();
      // Crossed out regular price
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 32px monospace';
      ctx.textAlign = 'center';
      var regPriceStr = 'Antes: $' + Math.round(d.priceReg).toLocaleString('es-CL');
      ctx.fillText(regPriceStr, w / 2, priceAreaY + 30);
      // Red strike-through line
      var textWidth = ctx.measureText(regPriceStr).width;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(w / 2 - textWidth / 2 - 10, priceAreaY + 20);
      ctx.lineTo(w / 2 + textWidth / 2 + 10, priceAreaY + 20);
      ctx.stroke();

      // Giant Offer Price
      ctx.fillStyle = '#fde047';
      ctx.shadowColor = 'rgba(0,0,0,0.9)';
      ctx.shadowBlur = 15;
      ctx.font = '900 88px system-ui, sans-serif';
      var offerPriceStr = '$' + Math.round(d.priceOff).toLocaleString('es-CL');
      ctx.fillText(offerPriceStr, w / 2, priceAreaY + 115);
      ctx.restore();

      // Bottom Footer CTA Bar
      var footerY = h - 135;
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.fillRect(48, footerY, w - 96, 85);
      ctx.strokeStyle = vs.frame;
      ctx.lineWidth = 2;
      ctx.strokeRect(48, footerY, w - 96, 85);

      // WhatsApp / Phone CTA
      ctx.fillStyle = '#22c55e';
      ctx.font = '900 28px system-ui';
      ctx.textAlign = 'left';
      ctx.fillText('PEDIDOS WHATSAPP: ' + d.phoneCta, 75, footerY + 52);

      // QR Code Simulated Badge
      if (d.showQr) {
        drawSimulatedQrCode(ctx, w - 125, footerY + 12, 60);
      }
      ctx.restore();
    }`;

fs.writeFileSync('scripts/generated_drawFlyerCanvas.js', drawFlyerReplacement);
console.log('Generated drawFlyerCanvas length:', drawFlyerReplacement.length);
