# WebPos AI — Enterprise SaaS POS & National Consumption Data Lake

[![Next.js](https://img.shields.io/badge/Next.js-15.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?logo=react)](https://react.dev/)
[![NestJS](https://img.shields.io/badge/NestJS-10.3-ea2849?logo=nestjs)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16.0-336791?logo=postgresql)](https://www.postgresql.org/)
[![ClickHouse](https://img.shields.io/badge/ClickHouse-24.3-F5E027?logo=clickhouse)](https://clickhouse.com/)
[![License](https://img.shields.io/badge/License-Proprietary-blue.svg)]()

> **Plataforma SaaS Point of Sale (POS) Cloud-Native para comercios de Chile y Latinoamérica con Data Lake de Inteligencia de Mercado en tiempo real.**

---

## 🎯 Tesis Estratégica & Modelo de Negocio Dual

1. **Software POS (\$20.000 CLP / mes)**:
   - Provee una caja POS ultra rápida, intuitiva y robusta para más de 100.000 comercios (almacenes, minimarkets, botillerías, ferreterías, farmacias, panaderías, restaurantes).
   - Genera ingresos recurrentes predecibles (\$2.000.000.000 CLP / mes a escala de 100k locales).
   - Emisión DTE nativa (Boleta Electrónica 39/41 y Factura 33 según normativa SII de Chile).

2. **Data Lake Nacional de Consumo (El "Nielsen-Killer" de \$1B+ USD)**:
   - Cada escaneo de código de barras en cualquier negocio genera **simultáneamente**:
     1. La transacción operativa del cliente (PostgreSQL con Row-Level Security).
     2. El evento analítico de telemetría de consumo anonimizado (Transactional Outbox -> Kafka -> ClickHouse/BigQuery).
   - Monetización B2B vendiendo **Market Share Radar**, **Elasticidad de Precios en Barrio** y **Detección de Productos Emergentes** a fabricantes de consumo masivo (CCU, Coca-Cola Andina, Nestlé, Unilever) por \$2,500 - \$10,000 USD/mes por marca.

---

## 🏛️ Arquitectura Enterprise

```
                                  [ Edge Clients ]
                  ┌──────────────────────┼──────────────────────┐
                  ▼                      ▼                      ▼
           Next.js 19 PWA         Mobile Exec App        B2B Data Portal
           (Cajero Offline-Ready) (Dueño iOS/Android)    (Marcas FMCG / CCU)
                  │                      │                      │
                  └──────────────────────┼──────────────────────┘
                                         ▼
                   [ Cloudflare Enterprise WAF + Kong Gateway ]
                                         │
                  ┌──────────────────────┴──────────────────────┐
                  ▼                                             ▼
          [ NestJS Core POS ]                         [ AI Copilot Agent ]
          • Tenant Context (RLS)                      • Text-to-SQL Guarded
          • Split Payments & Cash                     • Predicción de Stock (ROP)
          • SII DTE Boleta/Factura                    • Análisis RFM de Clientes
                  │
                  ├──> [ PostgreSQL 16 (Row-Level Security) ]
                  │    └──> [ outbox_lake_events (Transactional Outbox) ]
                  │
                  └──> [ Redis Enterprise 7.x ] (Cache, Lock, Carritos)
                                  │
                                  ▼ (Debezium CDC / Kafka Bus)
                 [ Anonymizer & Differential Privacy Worker ]
                 (Zero PII, Hash HMAC Argon2, Ley 21.096 Chile)
                                  │
                                  ▼
                 [ ClickHouse / BigQuery National Lake ]
                 (Billions of Barcode Telemetry Scans)
```

---

## 🚀 Estructura del Repositorio

```
Webpos/
├── database/
│   ├── 01_operational_schema.sql  # DDL PostgreSQL (Tenants, RLS, Ventas, Clientes, DTE, Outbox)
│   ├── 02_audit_and_triggers.sql  # Triggers de auditoría inmutable y Outbox Lake automático
│   └── 03_datalake_analytics.sql  # Esquema estrella ClickHouse / BigQuery (Fact Scans, Dim Barcodes)
├── backend/                       # Microservicios NestJS Enterprise
│   ├── src/core/tenancy/          # Middleware y AsyncLocalStorage para Aislamiento Multi-Tenant
│   ├── src/core/security/         # RolesGuard (SuperAdmin, Dueño, Admin, Cajero, Bodega)
│   ├── src/modules/pos/           # Motor de checkout atómico con cálculo IVA e ILA
│   ├── src/modules/inventory/     # Algoritmo de predicción de quiebre de stock
│   ├── src/modules/ai-copilot/    # Copiloto conversacional contextual
│   ├── src/modules/datalake/      # Hashing k-anonymity y agregación B2B
│   └── src/main.ts
├── frontend/                      # Aplicación PWA Next.js 15+ / React 19 / Tailwind
│   ├── src/app/pos/               # Caja POS con pistola lectora USB, billetes rápidos y boleta térmica
│   ├── src/app/page.tsx           # Dashboard Ejecutivo con KPI en CLP y curvas de demanda
│   ├── src/app/inventory/         # Inventario con alertas IA de días de stock restante
│   ├── src/app/customers/         # CRM con clasificación RFM (VIP, Frecuente, Inactivo)
│   ├── src/app/datalake/          # Portal B2B del Data Lake Nacional de Consumo
│   └── src/app/copilot/           # Copiloto IA conversacional estilo ChatGPT
├── docs/
│   ├── ARCHITECTURE.md            # Diagramas C4, Dual-Write Pattern, Seguridad CISO
│   ├── DATA_LAKE_SPEC.md          # Especificación del Data Lake y productos de monetización
│   └── API_SPECIFICATION.md       # Documentación OpenAPI / REST
├── docker-compose.yml             # Orquestación completa (Postgres, Redis, ClickHouse, Backend, Frontend)
└── README.md
```

---

## ⚡ Instalación y Puesta en Marcha Local

### Prerrequisitos
- Node.js 20+
- Docker & Docker Compose

### 1. Iniciar Infraestructura con Docker
```bash
docker-compose up -d
```
Esto levantará:
- PostgreSQL 16 en el puerto `5432` con esquemas y triggers inicializados.
- Redis en el puerto `6379`.
- ClickHouse Data Lake en los puertos `8123` y `9000`.
- Backend NestJS en `http://localhost:4000`.
- Frontend Next.js en `http://localhost:3000`.

### 2. Ejecutar Frontend Localmente
```bash
cd frontend
npm install
npm run dev
```
Abre en tu navegador: **`http://localhost:3000`**

---

## 🔒 Cumplimiento y Seguridad CISO

- **Cifrado en Reposo y Tránsito**: AES-256 en PostgreSQL, TLS 1.3 en todos los endpoints.
- **Protección de Datos**: Cumplimiento estricto de la **Ley 21.096 de Chile** y **GDPR**. Los datos del Data Lake son anonimizados en origen; ningún analista externo puede revertir un hash hacia el RUT de un consumidor o la identidad física de un almacén.
- **Auditoría Inmutable**: Todo login, descuento manual o apertura de gaveta de dinero queda registrado en la tabla append-only `audit_logs` con permisos revocados de UPDATE/DELETE.

---

## 📈 Roadmap hacia Serie A (\$10M+ USD)

1. **Fase 1 (Mes 1 - 6)**: Despliegue de los primeros 1.000 locales en la Región Metropolitana (Providencia, Ñuñoa, Santiago Centro, Maipú). Validación de NPS en cajeros y estabilidad del DTE con el SII.
2. **Fase 2 (Mes 6 - 12)**: Apertura del Data Lake B2B para las 5 principales marcas de consumo de Chile (CCU, Coca-Cola Andina, Soprole, Evercrisp, Nestlé). Ingreso recurrente por contratos de datos de \$50,000 USD/mes.
3. **Fase 3 (Mes 12 - 24)**: Expansión nacional (10.000 locales) y regional (Perú, Colombia, México). Lanzamiento del Marketplace de Reabastecimiento B2B con comisión del 1.5% GMV.
