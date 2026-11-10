# WebPos AI — REST API & Event Specification

## Base URL: `https://api.webpos.ai/v1`

---

## 1. Authentication & Multi-Tenancy

### `POST /auth/login`
- **Body**: `{ "email": "admin@botilleriaeltrebol.cl", "password": "..." }`
- **Response**:
```json
{
  "accessToken": "eyJhbGciOi...",
  "refreshToken": "eyJhbGciOi...",
  "expiresIn": 900,
  "tenant": {
    "id": "11111111-1111-1111-1111-111111111111",
    "name": "Botillería El Trébol",
    "rut": "76.192.834-5",
    "businessType": "botilleria",
    "region": "Metropolitana",
    "commune": "Providencia"
  },
  "user": {
    "id": "22222222-2222-2222-2222-222222222222",
    "role": "dueno",
    "name": "Diego Vergara"
  }
}
```

---

## 2. POS Checkout & Chilean DTE Settlement

### `POST /pos/checkout`
- **Headers**: `Authorization: Bearer <jwt>`, `x-tenant-id: <uuid>`
- **Body**:
```json
{
  "dteType": "boleta_electronica",
  "items": [
    {
      "productId": "prod-001",
      "sku": "BEB-001",
      "barcode": "7801610001234",
      "name": "Coca Cola 1.5L Original",
      "brand": "Coca-Cola",
      "quantity": 2,
      "unitCost": 1350,
      "unitPrice": 1990,
      "discount": 0
    }
  ],
  "payments": [
    {
      "method": "efectivo",
      "amount": 3980,
      "tenderedAmount": 5000
    }
  ],
  "discountTotal": 0
}
```
- **Response (201 Created)**:
```json
{
  "saleId": "sale-1731268000",
  "saleNumber": 104291,
  "dteFolio": 48920,
  "dteType": "boleta_electronica",
  "subtotalNeto": 3345,
  "iva": 635,
  "total": 3980,
  "change": 1020,
  "siiTrackId": "SII-CHL-99812-OK",
  "timestamp": "2026-11-10T16:30:00Z"
}
```

---

## 3. Inventory & AI Stockout Prediction

### `GET /inventory/ai-forecasts`
- **Response**:
```json
[
  {
    "productId": "prod-001",
    "name": "Coca Cola 1.5L Original",
    "brand": "Coca-Cola",
    "currentStock": 16,
    "averageDailySales": 2.0,
    "daysRemaining": 8,
    "status": "LOW_STOCK",
    "suggestedReorderQuantity": 60,
    "aiRecommendation": "Te quedan 8 días de stock del producto Coca Cola 1.5L Original. Sugerido pedir reposición antes del jueves."
  }
]
```

---

## 4. AI Copilot (Natural Language Business Intelligence)

### `POST /ai/copilot/query`
- **Body**: `{ "query": "¿Cuál fue mi producto más vendido esta semana?" }`
- **Response**:
```json
{
  "role": "assistant",
  "content": "Tu producto estrella durante los últimos 7 días ha sido Coca Cola 1.5L Original con 142 unidades vendidas y una facturación neta de $282.580 CLP.",
  "dataCard": {
    "type": "table",
    "title": "Top 3 Productos Más Vendidos",
    "rows": [
      { "Producto": "Coca Cola 1.5L Original", "Unidades": 142, "Total": "$282.580 CLP" }
    ]
  }
}
```

---

## 5. National Consumption Data Lake (B2B Telemetry Stream)

### `GET /datalake/category-intelligence?category=Cervezas&region=RM`
- **Headers**: `X-DataLake-API-Key: <enterprise_token>`
- **Response**:
```json
{
  "category": "Cervezas",
  "region": "Metropolitana de Santiago",
  "activePointsOfSale": 7450,
  "brands": [
    {
      "brand": "CCU (Cristal, Royal, Heineken)",
      "marketSharePercentage": 46.8,
      "unitsLast30Days": 3410000,
      "growthMoM": -0.8
    },
    {
      "brand": "Cervecería Chile (Corona, Budweiser, Becker)",
      "marketSharePercentage": 32.1,
      "unitsLast30Days": 2340000,
      "growthMoM": 5.2
    }
  ]
}
```
