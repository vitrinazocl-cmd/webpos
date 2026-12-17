# INFORME TÉCNICO DE AUDITORÍA DE SEGURIDAD Y ENDURECIMIENTO DEVSECOPS
**Proyecto:** WebPos AI (`vitrinazocl-cmd/webpos`)  
**Alcance Auditado:** Frontend (`index.html`, `netlify-deploy/index.html`, `frontend/`), API Serverless (`netlify/functions/api.mts`), Backend NestJS (`backend/src/main.ts`), Contenedores (`docker-compose.yml`), Configuración Edge (`netlify.toml`) y Base de Datos (`database/`).  
**Marcos de Referencia:** OWASP Top 10 (2021), OWASP ASVS, Zero Trust, Defense in Depth, Least Privilege y Leyes Chilenas 19.628 / 21.096.

---

## 1. Matriz de Riesgos Detectados y Mitigaciones Implementadas

### 1.1 Ausencia de Cabeceras HTTP de Seguridad (OWASP A05: Security Misconfiguration)
- **Criticidad:** Alta
- **Impacto:** Exposición a *Clickjacking* (`iframe`), *MIME-Sniffing*, ejecución de scripts no autorizados (XSS) y degradación de transporte TLS.
- **Probabilidad:** Alta
- **Mitigación Implementada:** Se configuró `[[headers]]` en `netlify.toml` (para `/*` y `/api/*`) y middleware de seguridad en `backend/src/main.ts` aplicando:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
  - `Content-Security-Policy` restrictivo (`object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`)
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`

### 1.2 Política CORS Permisiva con Comodín `*` (OWASP A01 / A05)
- **Criticidad:** Alta
- **Impacto:** Cualquier dominio externo malicioso podía invocar endpoints de la API; en NestJS además coexistía `origin: '*'` con `credentials: true` (configuración insegura).
- **Probabilidad:** Media-Alta
- **Mitigación Implementada:**
  - En `netlify/functions/api.mts`: reemplazo de `Access-Control-Allow-Origin: *` por `getAllowedOrigin(req)` con lista blanca (`ALLOWED_ORIGINS`, dominios `*.netlify.app`, `*.webprochile.cl` y `localhost` en desarrollo) + `Vary: Origin`.
  - En `backend/src/main.ts`: validación dinámica de origen contra `ALLOWED_ORIGINS` y desactivación de `x-powered-by`.

### 1.3 Fuga de Detalles Internos en Errores y XML sin Escapar (OWASP A09 / A03)
- **Criticidad:** Media-Alta
- **Impacto:** El bloque `catch` de `api.mts` devolvía `err?.message` y `err?.code` (códigos internos de PostgreSQL) al cliente. Además, `buildDteXml` interpolaba `clientRut` sin escape XML.
- **Probabilidad:** Media
- **Mitigación Implementada:**
  - Manejo centralizado de errores con `requestId` (UUID de correlación) en la respuesta HTTP 500 sin exponer trazas ni mensajes internos.
  - Logs estructurados JSON compatibles con SIEM (`event`, `requestId`, `path`, `method`, `ts`).
  - Función `escapeXml()` y `sanitizeText()` aplicadas en `buildDteXml()`.

### 1.4 Ausencia de Rate Limiting y Validación Global (OWASP A04 / A07)
- **Criticidad:** Media-Alta
- **Impacto:** Riesgo de abuso automatizado/DoS sobre endpoints `/api/sales`, `/api/copilot` y `/api/creative`, o envío de propiedades no permitidas al backend.
- **Probabilidad:** Media
- **Mitigación Implementada:**
  - En `netlify/functions/api.mts`: limitador por ventana deslizante (`checkRateLimit`: 120 req/min por IP y ruta, respondiendo HTTP `429` con `Retry-After`).
  - En `backend/src/main.ts`: activación de `ValidationPipe` global (`whitelist: true, forbidNonWhitelisted: true, transform: true`).

### 1.5 Secretos Hardcodeados en Infraestructura Local (OWASP A02 / A07)
- **Criticidad:** Crítica (si se reutilizan en producción)
- **Impacto:** Exposición en el historial Git de credenciales de PostgreSQL, Redis, ClickHouse, `JWT_SECRET` y `LAKE_PEPPER_SALT` en `docker-compose.yml`.
- **Probabilidad:** Alta
- **Mitigación Implementada:**
  - Parametrización completa mediante variables de entorno (`${VAR:-...}`) en `docker-compose.yml`.
  - Creación de `.env.example` como plantilla segura (con `.env` excluido en `.gitignore`).

### 1.6 Pipeline DevSecOps Continuo (CI/CD)
- **Implementación:** Se creó `.github/workflows/security-audit.yml` para ejecutar automáticamente en cada `push`/`pull_request` a `main`:
  - Escaneo de vulnerabilidades en dependencias (`npm audit --audit-level=high`).
  - Escaneo de secretos hardcodeados en `backend/`, `netlify/` y `docker-compose.yml`.

---

## 2. Verificación de Compatibilidad y Cero Regresiones
- **Acceso Libre de Demostración:** Se preservó íntegramente el flujo de prueba solicitado en `#home-login-screen` (`index.html` y `netlify-deploy/index.html`) sin afectar la experiencia de usuario.
- **Consultas SQL:** Verificado que todas las consultas en `netlify/functions/api.mts` utilizan parámetros posicionales (`$1`, `$2`, ...) junto a aislamiento multi-tenant por `app.current_tenant_id` (RLS).
- **XSS en Cliente:** Verificado el uso de `escHtml(...)` en renderizados dinámicos del DOM (tablas de inventario, clientes, POS y Copiloto IA).
