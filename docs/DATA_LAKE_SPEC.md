# WebPos AI — Data Lake Nacional de Consumo & B2B Monetization Engine

## 1. Executive Summary & The "$1B+ Data Moat"

While traditional POS companies focus on software subscription fees, **WebPos AI operates on a Dual Business Model**:

1. **SaaS POS Tier (\$20.000 CLP / month)**:
   - Ultra-affordable, best-in-class POS tailored for 100,000+ Chilean and Latin American corner stores (almacenes, minimarkets, botillerías, ferreterías, farmacias).
   - Serves as the high-velocity data ingestion edge.

2. **National Consumption Telemetry Engine (B2B Market Intelligence)**:
   - Captures high-frequency consumer purchases directly at the barcode scanner level in real time.
   - Traditional market research firms (NielsenIQ, Kantar Worldpanel) charge \$200,000+ USD/year to consumer goods companies (CCU, Coca-Cola Andina, Nestlé, Unilever, AB InBev) based on manual, lagging monthly sample panels.
   - **WebPos AI delivers real-time, census-level consumption telemetry with zero sampling latency**.

---

## 2. Event-Driven Architecture & Zero-PII Anonymization Pipeline

```
[POS Cashier Checkout]
         │ (ACID Transaction)
         ├──> [PostgreSQL Operational DB (Row-Level Security)]
         │         │
         │         └──> [outbox_lake_events (Transactional Outbox)]
         │
         └──> [Debezium CDC / Kafka Stream]
                   │
                   ▼
         [Anonymization & Differential Privacy Engine]
         • Strips Customer Names, RUTs, and Exact Street Addresses
         • Hashes RUTs with Rotating HMAC Pepper (K-Anonymity >= 15)
         • Maps Stores to Macro-Zones: Commune, Region, Socioeconomic Decile
                   │
                   ▼
         [ClickHouse / BigQuery National Consumption Lake]
         • 100M+ Scans / Month
         • Star Schema: dim_barcodes, dim_geo_chile, fact_national_scans
```

---

## 3. Compliance: Ley de Protección de Datos Chile (Ley 21.096) & GDPR

1. **K-Anonymity & L-Diversity**: No analytical query can isolate a cohort smaller than 15 independent retail transactions.
2. **Zero PII Exposure**: The analytical lake stores only product EAN barcodes, quantities, commune CUT codes, and timestamps.
3. **Differential Privacy**: Mathematical noise is injected into granular sub-communal volume queries to prevent reconstruction attacks.

---

## 4. Monetizable B2B Data Products

### Product 1: "Market Share Radar" (Subscription: \$2,500 - \$10,000 USD/mo)
- **Target**: CPG Brand Managers (e.g., CCU vs Cervecería Chile, Andina vs Embonor).
- **Deliverable**: Daily sell-out market share by commune, pack type, and price tier.

### Product 2: "Emerging Brand Radar" (Subscription: \$15,000 USD/quarter)
- **Target**: Venture Capital funds, FMCG M&A corporate teams, Distributors.
- **Deliverable**: Identification of breakout products (e.g. new energy drinks, imported snacks) experiencing 30%+ 7-day velocity spikes in neighborhood stores 6 weeks before entering Walmart or Cencosud.

### Product 3: "B2B Auto-Replenishment Marketplace" (1.5% GMV fee)
- **Target**: Wholesale Distributors (Dismarket, CCU Direct, Andina Direct).
- **Deliverable**: POS automated purchase orders routed directly into distributor logistics when inventory hits the AI safety threshold.
