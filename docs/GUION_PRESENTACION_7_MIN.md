# Guion de Disertación — WebPos AI (7 Minutos)

**Presentación:** `PRESENTACION_WEBPOS_AI.pptx` (10 láminas)  
**Duración total:** 7 minutos exactos (420 segundos, ritmo cómodo de ~140 palabras/minuto)  
**Objetivo:** Explicar de forma clara los beneficios, la arquitectura y cada módulo operativo de **WebPos AI** apoyándose en los pantallazos reales del sistema.

---

## Tabla de Tiempos

| Lámina | Tema | Tiempo | Duración |
|---|---|---|---|
| **1** | Portada Ejecutiva | `0:00 – 0:35` | 35 s |
| **2** | Problema, Beneficios y ROI | `0:35 – 1:30` | 55 s |
| **3** | Cómo Funciona (Arquitectura y 24h) | `1:30 – 2:15` | 45 s |
| **4** | Módulo 1: Dashboard Ejecutivo | `2:15 – 2:55` | 40 s |
| **5** | Módulo 2: Terminal Caja POS | `2:55 – 3:45` | 50 s |
| **6** | Módulo 3: Inventario Predictivo | `3:45 – 4:25` | 40 s |
| **7** | Módulo 4: Reportes & BI (60 FPS) | `4:25 – 5:05` | 40 s |
| **8** | Módulo 5: Clientes CRM & RFM | `5:05 – 5:45` | 40 s |
| **9** | Módulos 6 & 7: Copiloto IA + Studio Creativo | `5:45 – 6:25` | 40 s |
| **10** | Módulo 8: Data Lake B2B, Ley 19.628 y Cierre | `6:25 – 7:00` | 35 s |

---

## Desarrollo del Guion

### Lámina 1 — Portada Ejecutiva (`0:00 – 0:35` | 35 s)
> *"Buenos días / buenas tardes. Hoy les presento **WebPos AI**, nuestra plataforma SaaS desarrollada por **Web Pro Chile** para democratizar la tecnología en el comercio de barrio: almacenes, botillerías, minimarkets y pymes de todo el país.*
>
> *Nuestra premisa es simple: darle al comerciante local exactamente las mismas herramientas de caja, analítica e Inteligencia Artificial que usan las grandes cadenas de retail, pero en una interfaz rápida, fácil de usar y por una suscripción única todo incluido de **$20.000 pesos mensuales**, sin contratos forzosos y con soporte humano directo."*

`[Señalar en pantalla: el pantallazo del Dashboard Ejecutivo a la derecha y los 6 módulos clave a la izquierda.]`

---

### Lámina 2 — Problema, Beneficios y ROI (`0:35 – 1:30` | 55 s)
> *"¿Por qué nace WebPos AI? Porque hoy más del 80% de los comercios de barrio siguen operando con cuadernos, calculadoras o sistemas antiguos. Eso genera cuatro dolores diarios:*
> *Primero, no saben su ganancia real por producto ni cuánto pierden en merma. Segundo, sufren robo hormiga y vencimientos por no tener trazabilidad SKU a SKU. Tercero, calcular correctamente el IVA del 19% más los impuestos ILA de alcoholes y bebidas ante el SII es complejo. Y cuarto, cuando contratan un software tradicional, el soporte los deja solos.*
>
> *Con WebPos AI resolvemos los cuatro frentes: calculamos margen neto al instante, alertamos días de stock restante, automatizamos toda la carga tributaria del SII y acompañamos al cliente por WhatsApp y teléfono.*
>
> *Y en términos de retorno de inversión, $20.000 pesos al mes equivalen a **$666 pesos diarios**. Solo evitando que se venzan tres productos o reactivando a dos clientes que dejaron de venir, el sistema se paga solo varias veces al mes."*

---

### Lámina 3 — Cómo Funciona: Arquitectura y Puesta en Marcha (`1:30 – 2:15` | 45 s)
> *"¿Cómo funciona por dentro? La plataforma opera en cuatro capas conectadas:*
> *1. El **Terminal POS** corre en cualquier PC, tablet o celular, e incluye **Modo Offline Store-and-Forward**: si se corta internet, la caja sigue vendiendo y sincroniza automáticamente al volver la conexión.*
> *2. Todo se guarda en nuestro motor transaccional **PostgreSQL Live**, que descuenta stock en milisegundos y permite cargar catálogos de más de 10.000 SKUs vía Excel.*
> *3. El **Motor Tributario SII** calcula IVA e ILA, genera la boleta con Timbre Electrónico (TED) y arma el Libro de Ventas RCV para el F29.*
> *4. Encima corre nuestro ecosistema de **Inteligencia Artificial y Data Lake**.*
>
> *Además, la puesta en marcha toma **menos de 24 horas** en tres pasos: carga de catálogo, capacitación práctica al equipo y marcha blanca acompañada."*

---

### Lámina 4 — Módulo 1: Dashboard Ejecutivo (`2:15 – 2:55` | 40 s)
> *"Entrando ya a la aplicación en vivo, lo primero que ve el dueño es el **Dashboard Ejecutivo**.*
> *En una sola mirada tiene sus cinco indicadores críticos en tiempo real: ventas acumuladas con comparación respecto al día anterior, boletas transmitidas al SII, ticket promedio, base de clientes activos y lecturas en el Data Lake.*
>
> *Además, incorporamos un **Flujo de Simulación Dinámico** con 277 productos reales y 150 clientes para capacitar cajeros o probar escenarios antes de salir a producción, junto con accesos directos en un clic hacia la Caja POS, el CRM o la carga de Excel."*

`[Señalar en pantalla: las 5 tarjetas de KPIs superiores y la barra morada de simulación.]`

---

### Lámina 5 — Módulo 2: Terminal Caja POS (`2:55 – 3:45` | 50 s)
> *"Pasamos al corazón operativo del negocio: la **Terminal Caja POS**, diseñada para atender rápido en hora punta.*
> *El cajero puede buscar productos por nombre, SKU, código de barras EAN-13 o filtrar por categorías como Gaseosas, Aguas, Energéticas, Licores y Abarrotes.*
>
> *Al ir tocando productos, el **Ticket de Venta** a la derecha calcula automáticamente el Subtotal Neto, el IVA del 19%, los impuestos ILA cuando corresponden y el Total a pagar. Permite asignar al cliente por RUT o emitir a Consumidor Final, incluye atajos de billetes para dar vuelto exacto sin errores, emite boleta térmica con timbre TED y, como mencioné, sigue funcionando incluso sin internet."*

`[Señalar en pantalla: la grilla táctil de productos a la izquierda y el panel Ticket de Venta a la derecha.]`

---

### Lámina 6 — Módulo 3: Inventario Centralizado Predictivo (`3:45 – 4:25` | 40 s)
> *"Cada venta en la caja actualiza al instante el módulo de **Inventario Centralizado**.*
> *Aquí no solo vemos la cantidad física disponible: el sistema incorpora un algoritmo de **Autonomía en Días (Runway)** que cruza el stock actual con la velocidad de venta para avisar con anticipación cuántos días de cobertura quedan antes de un quiebre.*
>
> *También muestra el **Margen Comercial neto real** de cada producto —por ejemplo, 47% ya descontando costos e impuestos—, permite filtrar por proveedor y reimportar planillas Excel. Un detalle muy útil: desde cada fila, el comerciante puede enviar un producto con sobrestock directo al Studio Creativo IA para lanzar una oferta."*

`[Señalar en pantalla: las columnas de Stock, Autonomía en días y Margen en verde.]`

---

### Lámina 7 — Módulo 4: Reportes & BI en Vivo (60 FPS) (`4:25 – 5:05` | 40 s)
> *"En el módulo de **Business Intelligence y Reportes**, entregamos analítica en vivo a 60 cuadros por segundo con tres gráficos interactivos:*
> *Primero, la **Curva de Facturación minuto a minuto**, ideal para detectar horarios punta y flujo de caja en pesos por minuto.*
> *Segundo, la **Cuota de Mercado por Marcas**, para ver qué porcentaje de la venta se llevan fabricantes como CCU o Coca-Cola Andina.*
> *Y tercero, el **Top 5 de Rotación**, que muestra qué productos se mueven más rápido para optimizar el espacio en góndolas y refrigeradores.*
>
> *Arriba a la derecha, con un solo clic se exporta el **Libro de Ventas RCV para el SII (F29)** y toda la reportería a Excel."*

`[Señalar en pantalla: los 3 gráficos inferiores y el botón verde "Libro Ventas RCV (SII F29)".]`

---

### Lámina 8 — Módulo 5: Clientes CRM & Segmentación RFM (`5:05 – 5:45` | 40 s)
> *"El quinto módulo es nuestro **CRM con Segmentación RFM automatizada**, algo que normalmente solo tienen los grandes supermercados.*
> *El sistema clasifica automáticamente a los clientes según Recencia, Frecuencia y Valor Monetario:*
> *- Identifica a los **Clientes VIP** —con ticket promedio alto y compra recurrente—;*
> *- A los **Frecuentes** de canasta semanal;*
> *- Y levanta una alerta clave de **En Riesgo de Fuga** cuando un cliente lleva más de 45 días sin comprar, para enviarle una promoción de rescate.*
>
> *Además, registra su marca y categoría favorita, y con el botón de carrito podemos asignarlo directo a la Caja POS en un clic."*

`[Señalar en pantalla: los filtros VIP / Frecuentes / En Riesgo y la tabla con RUT y preferencias.]`

---

### Lámina 9 — Módulos 6 & 7: Copiloto IA & Studio Creativo (`5:45 – 6:25` | 40 s)
> *"Aquí es donde la Inteligencia Artificial marca una diferencia concreta para el almacenero:*
> *A la izquierda tenemos el **Copiloto WebPos AI**, conectado directo a la base PostgreSQL. El dueño no necesita saber hacer tablas dinámicas: simplemente pregunta en lenguaje natural —'¿cuál es mi producto más vendido?', '¿qué clientes VIP no han venido?' o '¿qué tiene riesgo de quiebre?'— y obtiene la respuesta exacta en menos de un segundo.*
>
> *Y a la derecha está el **Studio Creativo IA**: conectado al inventario real, permite generar en segundos flyers en alta definición (1080×1920), fotos, videos y logos con 35 estilos visuales, incluyendo precios actualizados y código QR de WhatsApp para publicar directo en estados o grupos vecinales."*

`[Señalar en pantalla: Copiloto IA a la izquierda y la vista previa del flyer 1080×1920 a la derecha.]`

---

### Lámina 10 — Data Lake B2B, Ley 19.628 y Cierre (`6:25 – 7:00` | 35 s)
> *"Para cerrar, nuestro octavo módulo: el **Data Lake Nacional B2B**.*
> *WebPos AI consolida telemetría de venta *sell-out* en tiempo real para marcas de consumo masivo y distribuidores, pero bajo un estricto cumplimiento de las **Leyes chilenas 19.628 y 21.096** de protección de datos: todos los datos personales como RUT, nombre y teléfono se disocian criptográficamente con **SHA-256**, y esa participación bonifica al almacenero.*
>
> *En resumen, WebPos AI une punto de venta, cumplimiento SII, inventario predictivo, CRM e Inteligencia Artificial en una sola plataforma accesible. Estamos listos para responder sus preguntas. Muchas gracias."*

`[Señalar en pantalla: el bloque de Gobernanza Ley 19.628 y los datos de contacto de Web Pro Chile.]`

---

## Consejos Rápidos para tu Disertación
- **Si te queda poco tiempo:** resume las láminas 4 y 6 en 25 segundos cada una; nunca recortes la **Lámina 2** (beneficios/ROI) ni la **Lámina 9** (IA), que son las que más impactan.
- **Frase ancla para preguntas de precio:** *"Con solo recuperar la merma de 3 productos o reactivar 2 clientes por WhatsApp al mes, la suscripción de \$20.000 CLP queda 100% cubierta."*
