# CilCash — API Specification
> Generated from `src/lib/api.ts` · Last updated: 2026-04-18

---

## Konvensi Umum

### Base URL
```
/api/v1
```

### Wrapper Response

Semua endpoint menggunakan wrapper berikut:

```json
// Non-paginated
{
  "message": "OK",
  "payload": { ... }
}

// Paginated
{
  "message": "OK",
  "payload": [ ... ],
  "meta": {
    "current_page": 1,
    "total_pages": 5,
    "total_records": 100
  }
}
```

### Range Parameter

Endpoint yang menerima `range` mendukung nilai: `7d` · `30d` · `90d`

---

## Daftar Endpoint

| # | Modul | Method | Path |
|---|-------|--------|------|
| 1 | Overview | GET | `/overview/kpis` |
| 2 | Overview | GET | `/overview/revenue-trend` |
| 3 | Overview | GET | `/overview/cash-flow` |
| 4 | Cash Flow | GET | `/cash-flow/summary` |
| 5 | Cash Flow | GET | `/cash-flow/summary-v2` |
| 6 | Cash Flow | GET | `/cash-flow/trend-v2` |
| 7 | Cash Flow | GET | `/cash-flow/topup-by-method` |
| 8 | Cash Flow | GET | `/cash-flow/direct-by-client` |
| 9 | Cash Flow | GET | `/cash-flow/topups` |
| 10 | Cash Flow | GET | `/cash-flow/direct-payments` |
| 11 | Cash Flow | GET | `/cash-flow/fees` |
| 12 | DU Circulation | GET | `/du/coin-types` |
| 13 | DU Circulation | GET | `/du/summary` |
| 14 | DU Circulation | GET | `/du/supply-trend` |
| 15 | DU Circulation | GET | `/du/issued-burned` |
| 16 | DU Circulation | GET | `/du/by-era` |
| 17 | DU Circulation | GET | `/du/rates` |
| 18 | DU Circulation | GET | `/du/top-holders` |
| 19 | Revenue | GET | `/revenue/summary-v2` |
| 20 | Revenue | GET | `/revenue/trend-v2` |
| 21 | Revenue | GET | `/revenue/fee-types` |
| 22 | Revenue | GET | `/revenue/by-segment` |
| 23 | Users | GET | `/users/summary` |
| 24 | Users | GET | `/users/growth` |
| 25 | Users | GET | `/users/top-spenders` |
| 26 | Transactions | GET | `/transactions` |
| 27 | Ledger | GET | `/ledger` |
| 28 | Affiliate | GET | `/affiliate/summary` |
| 29 | Affiliate | GET | `/affiliate/commission-issued` |
| 30 | Affiliate | GET | `/affiliate/top-affiliators` |
| 31 | Affiliate | GET | `/affiliate/affiliators` |
| 32 | Affiliate | GET | `/affiliate/claims` |
| 33 | Audit Log | GET | `/audit-log` |

---

## 1. Overview

### 1.1 `GET /overview/kpis`

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `range` | `7d\|30d\|90d` | No | Default: `30d` |

**Response**

```json
{
  "message": "OK",
  "payload": {
    "total_revenue": 1284500,
    "total_users": 3842,
    "total_transactions": 18493,
    "active_users": 1206,
    "deltas": {
      "revenue": 12.4,
      "users": 8.2,
      "transactions": 5.7,
      "active_users": -2.1
    }
  }
}
```

> `deltas` = persentase perubahan vs periode sebelumnya (positif = naik, negatif = turun)

---

### 1.2 `GET /overview/revenue-trend`

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `range` | `7d\|30d\|90d` | No | Default: `30d` |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "amount": 42000 },
    { "date": "2026-03-16", "amount": 38500 },
    { "date": "2026-03-17", "amount": 45200 }
  ]
}
```

---

### 1.3 `GET /overview/cash-flow`

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `range` | `7d\|30d\|90d` | No | Default: `30d` |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "inflow": 55000, "outflow": 32000 },
    { "date": "2026-03-16", "inflow": 48000, "outflow": 28000 }
  ]
}
```

---

## 2. Cash Flow

### 2.1 `GET /cash-flow/summary`

> Digunakan untuk KPI **Outflow** dan **Net Flow** (fitur withdrawal, coming soon dari BE).

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": {
    "total_inflow": 1540200,
    "total_outflow": 987300,
    "net_flow": 552900,
    "deltas": {
      "inflow": 9.1,
      "outflow": 4.2,
      "net_flow": 15.3
    }
  }
}
```

---

### 2.2 `GET /cash-flow/summary-v2`

> Memisahkan inflow dari **Top-up** vs **Direct Payment**.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": {
    "topup_inflow": 1120000,
    "direct_inflow": 420200,
    "total_inflow": 1540200,
    "deltas": {
      "topup": 11.2,
      "direct": 4.8,
      "total": 9.1
    }
  }
}
```

---

### 2.3 `GET /cash-flow/trend-v2`

> Data harian untuk stacked bar chart (topup + direct payment).

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "topup": 38000, "direct": 12000 },
    { "date": "2026-03-16", "topup": 35000, "direct": 9500 },
    { "date": "2026-03-17", "topup": 41000, "direct": 14200 }
  ]
}
```

---

### 2.4 `GET /cash-flow/topup-by-method`

> Proporsi top-up per metode pembayaran, untuk donut chart.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "method": "FPX",           "amount": 620000, "percentage": 55.4 },
    { "method": "Bank Transfer", "amount": 310000, "percentage": 27.7 },
    { "method": "Card",          "amount": 120000, "percentage": 10.7 },
    { "method": "E-Wallet",      "amount":  70000, "percentage":  6.2 }
  ]
}
```

---

### 2.5 `GET /cash-flow/direct-by-client`

> Proporsi direct payment per client/produk, untuk donut chart.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "client_name": "Passport Services",     "amount": 185000, "percentage": 44.0 },
    { "client_name": "Identity Verification", "amount": 142000, "percentage": 33.8 },
    { "client_name": "Coin Exchange",         "amount":  93200, "percentage": 22.2 }
  ]
}
```

---

### 2.6 `GET /cash-flow/topups`

> Daftar transaksi top-up dengan pagination.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |
| `status` | `SUCCESS\|PENDING\|FAILED` | No | Filter status |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "id": "TU-001",
      "user_id": "USR-4412",
      "user_name": "Ahmad Razak",
      "amount_idr": 50000,
      "du_amount": 500,
      "method": "FPX",
      "status": "SUCCESS",
      "provider": "Midtrans",
      "timestamp": "2026-04-14T14:22:00Z"
    },
    {
      "id": "TU-002",
      "user_id": "USR-5531",
      "user_name": "Siti Aminah",
      "amount_idr": 25000,
      "du_amount": 250,
      "method": "Bank Transfer",
      "status": "PENDING",
      "provider": "Trakteer",
      "timestamp": "2026-04-14T11:05:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 8,
    "total_records": 154
  }
}
```

---

### 2.7 `GET /cash-flow/direct-payments`

> Daftar direct payment (produk Interdotz bayar langsung via Midtrans, bukan DU).

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |
| `status` | `SUCCESS\|PENDING\|FAILED` | No | Filter status |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "id": "DP-001",
      "client_name": "Passport Services",
      "ref_id": "PS-REF-0092",
      "customer_name": "Budi Santoso",
      "amount_idr": 350000,
      "method": "Bank Transfer",
      "status": "SUCCESS",
      "timestamp": "2026-04-14T11:05:00Z"
    },
    {
      "id": "DP-002",
      "client_name": "Identity Verification",
      "ref_id": "IV-REF-0041",
      "customer_name": null,
      "amount_idr": 150000,
      "method": "Card",
      "status": "SUCCESS",
      "timestamp": "2026-04-14T09:30:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 3,
    "total_records": 58
  }
}
```

---

### 2.8 `GET /cash-flow/fees`

> Breakdown fee per jenis, untuk progress bar display.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "type": "Transaction Fee",  "amount": 24500, "percentage": 48.2 },
    { "type": "Service Fee",      "amount": 15800, "percentage": 31.1 },
    { "type": "Withdrawal Fee",   "amount":  7200, "percentage": 14.2 },
    { "type": "Late Payment Fee", "amount":  3300, "percentage":  6.5 }
  ]
}
```

---

## 3. DU Circulation

### 3.1 `GET /du/coin-types`

> Daftar semua CoinType yang ada di sistem.

**Query Parameters** — tidak ada

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "id": 1, "name": "CRISIS v1", "symbol": "CRv1", "version": 1, "era": "CRISIS", "is_active": true },
    { "id": 2, "name": "CRISIS v2", "symbol": "CRv2", "version": 2, "era": "CRISIS", "is_active": true },
    { "id": 3, "name": "FUTURE v1", "symbol": "FTv1", "version": 1, "era": "FUTURE", "is_active": true },
    { "id": 4, "name": "FUTURE v2", "symbol": "FTv2", "version": 2, "era": "FUTURE", "is_active": false }
  ]
}
```

> `is_active: false` = tidak ditampilkan di tab selector FE

---

### 3.2 `GET /du/summary`

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `range` | `7d\|30d\|90d` | No | Default: `30d` |
| `coin_type_id` | `number` | No | Jika kosong = semua coin type |

**Response**

```json
{
  "message": "OK",
  "payload": {
    "total_circulation": 4820000,
    "total_issued": 620000,
    "total_burned": 185000,
    "avg_user_balance": 1254,
    "deltas": {
      "circulation": 3.2,
      "issued": 8.5,
      "burned": -1.4
    }
  }
}
```

---

### 3.3 `GET /du/supply-trend`

> Area chart multi-line: satu key `ct_{id}` per coin type aktif.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `range` | `7d\|30d\|90d` | No | Default: `30d` |
| `coin_type_id` | `number` | No | Jika diisi, hanya return satu key |

**Response** (tanpa filter coin type)

```json
{
  "message": "OK",
  "payload": [
    {
      "date": "2026-03-15",
      "ct_1": 1820000,
      "ct_2": 1540000,
      "ct_3": 960000
    },
    {
      "date": "2026-03-16",
      "ct_1": 1835000,
      "ct_2": 1552000,
      "ct_3": 975000
    }
  ]
}
```

**Response** (dengan `coin_type_id=1`)

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "ct_1": 1820000 },
    { "date": "2026-03-16", "ct_1": 1835000 }
  ]
}
```

---

### 3.4 `GET /du/issued-burned`

> Bar chart harian: berapa DU diterbitkan (topup + affiliate) dan dibakar.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `range` | `7d\|30d\|90d` | No | Default: `30d` |
| `coin_type_id` | `number` | No | Filter per coin type |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "date": "2026-03-15",
      "issued_topup": 18500,
      "issued_affiliate": 3200,
      "burned": 6400
    },
    {
      "date": "2026-03-16",
      "issued_topup": 16200,
      "issued_affiliate": 2800,
      "burned": 5900
    }
  ]
}
```

---

### 3.5 `GET /du/by-era`

> Proporsi DU beredar saat ini per era/versi, untuk donut chart.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `coin_type_id` | `number` | No | Filter per coin type |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "era": "CRISIS v1", "amount": 1820000 },
    { "era": "CRISIS v2", "amount": 1540000 },
    { "era": "FUTURE v1", "amount":  960000 },
    { "era": "FUTURE v2", "amount":  500000 }
  ]
}
```

---

### 3.6 `GET /du/rates`

> Rate harga DU per TopupPackage yang aktif (`isActive = true`).

**Query Parameters** — tidak ada

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "package_name": "Starter",
      "du_amount": 100,
      "price_idr": 10000,
      "rate_per_du": 100,
      "coin_type_id": 1
    },
    {
      "package_name": "Pro",
      "du_amount": 500,
      "price_idr": 45000,
      "rate_per_du": 90,
      "coin_type_id": 1
    },
    {
      "package_name": "Elite",
      "du_amount": 2000,
      "price_idr": 160000,
      "rate_per_du": 80,
      "coin_type_id": 1
    }
  ]
}
```

---

### 3.7 `GET /du/top-holders`

> Top user berdasarkan saldo DU tertinggi.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `limit` | `number` | No | Default: `20` |
| `coin_type_id` | `number` | No | Filter per coin type |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "rank": 1,
      "user_id": "USR-4412",
      "name": "Ahmad Razak",
      "coin_type": "CRISIS v1",
      "du_balance": 48200,
      "du_spent": 128400,
      "last_active": "2026-04-14T15:30:00Z"
    },
    {
      "rank": 2,
      "user_id": "USR-5531",
      "name": "Siti Aminah",
      "coin_type": "CRISIS v2",
      "du_balance": 36100,
      "du_spent": 96200,
      "last_active": "2026-04-14T12:00:00Z"
    }
  ]
}
```

---

## 4. Revenue

### 4.1 `GET /revenue/summary-v2`

> Revenue IDR dan DU ditampilkan **terpisah** — tidak dikonversi karena rate tidak fixed.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": {
    "idr_total": 1284500,
    "du_total": 95200,
    "idr_delta": 12.4,
    "du_delta": 7.8,
    "growth": 10.5
  }
}
```

> `growth` = rata-rata pertumbuhan gabungan IDR+DU vs periode sebelumnya (dalam %)

---

### 4.2 `GET /revenue/trend-v2`

> Dua line chart: IDR fee dan DU fee per hari.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "idr_fee": 43500, "du_fee": 3200 },
    { "date": "2026-03-16", "idr_fee": 39800, "du_fee": 2900 },
    { "date": "2026-03-17", "idr_fee": 47200, "du_fee": 3600 }
  ]
}
```

---

### 4.3 `GET /revenue/fee-types`

> Breakdown revenue per jenis fee. Currency bisa `IDR` atau `DU`.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "fee_type": "Top-up Fee",      "amount": 620000, "currency": "IDR", "percentage": 48.3 },
    { "fee_type": "Withdrawal Fee",  "amount": 310000, "currency": "IDR", "percentage": 24.1 },
    { "fee_type": "Transaction Fee", "amount":  62000, "currency": "DU",  "percentage": 15.8 },
    { "fee_type": "Service Fee",     "amount": 152000, "currency": "IDR", "percentage": 11.8 }
  ]
}
```

---

### 4.4 `GET /revenue/by-segment`

> Proporsi revenue per segmen user, untuk donut chart.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "segment": "Enterprise", "amount": 542000, "percentage": 42.2 },
    { "segment": "SME",        "amount": 384200, "percentage": 29.9 },
    { "segment": "Individual", "amount": 248300, "percentage": 19.3 },
    { "segment": "Government", "amount": 110000, "percentage":  8.6 }
  ]
}
```

---

## 5. Users

### 5.1 `GET /users/summary`

**Query Parameters** — tidak ada

**Response**

```json
{
  "message": "OK",
  "payload": {
    "total": 3842,
    "new": 287,
    "active": 1206
  }
}
```

> `new` = user yang bergabung di periode `30d` terakhir
> `active` = user yang bertransaksi di periode `30d` terakhir

---

### 5.2 `GET /users/growth`

> Kumulatif total user per hari, untuk line chart.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "count": 3610 },
    { "date": "2026-03-16", "count": 3632 },
    { "date": "2026-03-17", "count": 3658 }
  ]
}
```

---

### 5.3 `GET /users/top-spenders`

> Top user berdasarkan total spending (DU).

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `limit` | `number` | No | Default: `20` |
| `range` | `7d\|30d\|90d` | No | Default: `30d` |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "user_id": "USR-4412",
      "name": "Ahmad Razak",
      "total_spent": 128400,
      "transaction_count": 342,
      "last_active": "2026-04-14T15:30:00Z"
    },
    {
      "user_id": "USR-5531",
      "name": "Siti Aminah",
      "total_spent": 96200,
      "transaction_count": 287,
      "last_active": "2026-04-14T12:00:00Z"
    }
  ]
}
```

---

## 6. Transactions

### 6.1 `GET /transactions`

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |
| `status` | `SUCCESS\|PENDING\|FAILED` | No | Filter status |
| `method` | `FPX\|Card\|Bank Transfer\|E-Wallet` | No | Filter metode |
| `type` | `top-up\|withdrawal\|transfer\|payment` | No | ⚠️ Filter baru — BE perlu support |
| `currency` | `IDR\|DU` | No | ⚠️ Filter baru — BE perlu support |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "id": "TXN-020001",
      "user_id": "USR-4412",
      "user_name": "Ahmad Razak",
      "amount": 50000,
      "currency": "IDR",
      "status": "SUCCESS",
      "method": "FPX",
      "timestamp": "2026-04-14T14:22:00Z"
    },
    {
      "id": "TXN-020002",
      "user_id": "USR-5531",
      "user_name": "Siti Aminah",
      "amount": 500,
      "currency": "DU",
      "status": "SUCCESS",
      "method": null,
      "timestamp": "2026-04-14T13:10:00Z"
    },
    {
      "id": "TXN-020003",
      "user_id": "USR-6102",
      "user_name": "Raj Kumar",
      "amount": 25000,
      "currency": "IDR",
      "status": "FAILED",
      "method": "Card",
      "timestamp": "2026-04-13T14:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 10,
    "total_records": 200
  }
}
```

---

## 7. Ledger

### 7.1 `GET /ledger`

> Double-entry accounting — setiap transaksi menghasilkan minimal 2 baris berpasangan.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |
| `type` | `top-up\|withdrawal\|fee\|refund` | No | Filter jenis entry |
| `currency` | `IDR\|DU` | No | ⚠️ Filter baru — BE perlu support |
| `search` | `string` | No | Cari di ref_id, description, actor |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "id": "LE-001",
      "date": "2026-04-14T14:22:00Z",
      "actor": "Ahmad Razak",
      "debit": 0,
      "credit": 5000,
      "ref_id": "TU-001",
      "description": "Top-up via FPX",
      "type": "top-up",
      "currency": "IDR",
      "running_balance": 5000
    },
    {
      "id": "LE-002",
      "date": "2026-04-14T14:22:00Z",
      "actor": "SYSTEM",
      "debit": 5000,
      "credit": 0,
      "ref_id": "TU-001",
      "description": "Cash received — FPX top-up",
      "type": "top-up",
      "currency": "IDR",
      "running_balance": 0
    },
    {
      "id": "LE-003",
      "date": "2026-04-14T10:30:00Z",
      "actor": "SYSTEM",
      "debit": 500,
      "credit": 0,
      "ref_id": "FEE-001",
      "description": "Transaction fee charged",
      "type": "fee",
      "currency": "DU",
      "running_balance": 47700
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 12,
    "total_records": 240
  }
}
```

> **Aturan double-entry:**
> - Setiap baris: `debit` ATAU `credit` yang terisi, sisanya `0`
> - Setiap transaksi = minimal 2 baris berpasangan dengan `ref_id` yang sama
> - `running_balance` = saldo akumulatif setelah baris ini diproses
> - `currency` bisa `IDR` atau `DU` ⚠️ field baru, BE perlu menambahkan

---

## 8. Affiliate

### 8.1 `GET /affiliate/summary`

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": {
    "total_affiliators": 142,
    "commission_pending_du": 28400,
    "commission_claimed_du": 195600,
    "total_referrals": 1083
  }
}
```

---

### 8.2 `GET /affiliate/commission-issued`

> DU yang diterbitkan sebagai komisi per hari, untuk bar chart.

**Query Parameters**

| Param | Type | Required |
|-------|------|----------|
| `range` | `7d\|30d\|90d` | No |

**Response**

```json
{
  "message": "OK",
  "payload": [
    { "date": "2026-03-15", "amount_du": 3200 },
    { "date": "2026-03-16", "amount_du": 2850 },
    { "date": "2026-03-17", "amount_du": 4100 }
  ]
}
```

---

### 8.3 `GET /affiliate/top-affiliators`

> Top affiliator berdasarkan total komisi yang diperoleh, untuk horizontal bar chart.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `limit` | `number` | No | Default: `10` |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "affiliate_id": 12,
      "user_id": "USR-4412",
      "name": "Ahmad Razak",
      "code": "AHMAD10",
      "commission_earned_du": 18400
    },
    {
      "affiliate_id": 7,
      "user_id": "USR-5531",
      "name": "Siti Aminah",
      "code": "SITI20",
      "commission_earned_du": 14200
    }
  ]
}
```

---

### 8.4 `GET /affiliate/affiliators`

> Daftar lengkap affiliator dengan detail komisi.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "affiliate_id": 12,
      "user_id": "USR-4412",
      "name": "Ahmad Razak",
      "code": "AHMAD10",
      "referral_count": 48,
      "current_percentage": 10.0,
      "pending_du": 2400,
      "claimed_du": 16000,
      "is_active": true,
      "last_active": "2026-04-14T15:30:00Z"
    },
    {
      "affiliate_id": 7,
      "user_id": "USR-5531",
      "name": "Siti Aminah",
      "code": "SITI20",
      "referral_count": 31,
      "current_percentage": 8.5,
      "pending_du": 1800,
      "claimed_du": 12400,
      "is_active": false,
      "last_active": "2026-03-28T09:10:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 8,
    "total_records": 142
  }
}
```

---

### 8.5 `GET /affiliate/claims`

> Daftar klaim komisi yang diajukan affiliator.

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |
| `status` | `REQUESTED\|APPROVED\|REJECTED` | No | Filter status klaim |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "claim_id": 88,
      "affiliate_id": 12,
      "affiliator_name": "Ahmad Razak",
      "amount_du": 5000,
      "status": "REQUESTED",
      "created_at": "2026-04-13T09:15:00Z"
    },
    {
      "claim_id": 87,
      "affiliate_id": 7,
      "affiliator_name": "Siti Aminah",
      "amount_du": 3500,
      "status": "APPROVED",
      "created_at": "2026-04-10T14:20:00Z"
    },
    {
      "claim_id": 86,
      "affiliate_id": 19,
      "affiliator_name": null,
      "amount_du": 1200,
      "status": "REJECTED",
      "created_at": "2026-04-09T11:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 3,
    "total_records": 55
  }
}
```

---

## 9. Audit Log

### 9.1 `GET /audit-log`

**Query Parameters**

| Param | Type | Required | Keterangan |
|-------|------|----------|-----------|
| `page` | `number` | No | Default: `1` |
| `limit` | `number` | No | Default: `20` |
| `actor` | `string` | No | Filter by actor ID atau nama |
| `action` | `string` | No | Filter by action code (e.g. `APPROVE_WITHDRAWAL`) |

**Response**

```json
{
  "message": "OK",
  "payload": [
    {
      "id": "AU-001",
      "timestamp": "2026-04-14T15:42:00Z",
      "actor_id": "admin@cilcash.my",
      "actor_name": "Admin CilCash",
      "action": "APPROVE_WITHDRAWAL",
      "description": "Approved withdrawal WD-001 for Ahmad Razak (RM 3,000)"
    },
    {
      "id": "AU-002",
      "timestamp": "2026-04-14T14:30:00Z",
      "actor_id": "SYSTEM",
      "actor_name": null,
      "action": "PROCESS_TOPUP",
      "description": "Processed FPX top-up TU-001 for Ahmad Razak (RM 5,000)"
    },
    {
      "id": "AU-003",
      "timestamp": "2026-04-14T12:15:00Z",
      "actor_id": "admin@cilcash.my",
      "actor_name": "Admin CilCash",
      "action": "UPDATE_USER",
      "description": "Updated KYC status for Siti Aminah to VERIFIED"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 5,
    "total_records": 98
  }
}
```

**Daftar nilai `action` yang umum digunakan:**

| Action | Keterangan |
|--------|-----------|
| `APPROVE_WITHDRAWAL` | Admin approve withdrawal request |
| `REJECT_WITHDRAWAL` | Admin reject withdrawal request |
| `PROCESS_TOPUP` | Sistem proses top-up berhasil |
| `FAILED_TRANSACTION` | Transaksi gagal |
| `UPDATE_USER` | Admin update data user (KYC, dll) |
| `DISABLE_USER` | Admin nonaktifkan akun user |
| `CREATE_USER` | Admin buat akun baru |
| `APPROVE_KYC` | Admin approve KYC user |
| `CHARGE_FEE` | Sistem charge fee ke user |
| `EXPORT_REPORT` | Admin export laporan |
| `UPDATE_CONFIG` | Admin update konfigurasi sistem |
| `DAILY_RECONCILIATION` | Sistem rekonsiliasi ledger harian |

---

## Catatan untuk Backend

### ⚠️ Perubahan yang diperlukan pada endpoint existing

| Endpoint | Perubahan |
|----------|-----------|
| `GET /ledger` | Tambah query param `currency=IDR\|DU` · Tambah field `currency` di setiap item response |
| `GET /transactions` | Tambah query param `type=top-up\|withdrawal\|transfer\|payment` dan `currency=IDR\|DU` |

### ⏳ Coming Soon (BE belum implement)

| Endpoint | Blocked by |
|----------|-----------|
| `GET /cash-flow/outflow` | Fitur withdrawal belum ada |
| `GET /cash-flow/net-flow` | Depends on withdrawal |
