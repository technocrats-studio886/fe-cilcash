# 📋 CilCash Dashboard — Page Plan

> Derived from [`BIG-PICTURE.md`](./BIG-PICTURE.md)  
> System: Internal financial monitoring + ledger dashboard  
> Stack: React · TanStack Query · TanStack Table · Recharts

---

## 🗂️ Page Inventory

| # | Page | Route | Priority |
|---|------|-------|----------|
| — | Shared Layout | (all routes) | Foundation |
| 1 | Overview | `/` | High |
| 2 | Cash Flow | `/cash-flow` | High |
| 3 | Revenue | `/revenue` | High |
| 4 | Users | `/users` | Medium |
| 5 | Ledger | `/ledger` | **Critical** |
| 6 | Transactions | `/transactions` | High |
| 7 | Audit Log | `/audit-log` | Medium |
| — | Settings | `/settings` | Low |

---

## 🏗️ Shared Layout (All Pages)

### Sidebar
- Logo / brand name
- Navigation links (with active state highlighting):
  - Overview
  - Cash Flow
  - Revenue
  - Users
  - **Ledger** ← visually emphasized (bold / accent color)
  - Transactions
  - Audit Log
  - Settings
- Collapsible on mobile

### Topbar
- **Date range picker**: Today · 7d · 30d · Custom
- **Global search**: User name / Transaction ID
- **Admin profile dropdown**: Avatar, name, logout

---

## 📄 Page 1 — Overview

**Route**: `/`  
**Purpose**: High-level business health at a glance.

### Layout Zones
```
┌─────────────────────────────────────────────┐
│  KPI Cards (4 cards in a row)               │
├─────────────────────────────────────────────┤
│  Revenue Trend Chart  │  Cash Flow Chart    │
├─────────────────────────────────────────────┤
│  Recent Transactions Table                  │
└─────────────────────────────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `KpiCard` | Card | Total Revenue, Total Users, Total Transactions, Active Users |
| `RevenueTrendChart` | Line Chart | Revenue over time (x: date, y: amount) |
| `CashFlowChart` | Area/Line Chart | Inflow vs Outflow on the same axes |
| `RecentTransactionsTable` | Table | Last 10–20 transactions, columns: ID · User · Amount · Status · Date |

### Data Requirements
- `GET /api/overview/kpis` → `{ revenue, users, transactions, activeUsers }`
- `GET /api/overview/revenue-trend?range=7d` → `[{ date, amount }]`
- `GET /api/overview/cash-flow?range=7d` → `[{ date, inflow, outflow }]`
- `GET /api/transactions?limit=10` → recent transactions list

---

## 📄 Page 2 — Cash Flow

**Route**: `/cash-flow`  
**Purpose**: Track all money movement in and out of the platform.

### Layout Zones
```
┌────────────────────────────────────────────────┐
│  KPI Cards (3): Inflow · Outflow · Net Flow    │
├────────────────────────────────────────────────┤
│  Inflow vs Outflow Bar Chart                   │
├─────────────────┬──────────────────────────────┤
│  Top-up Table   │  Withdrawal Table            │
├─────────────────┴──────────────────────────────┤
│  Fees Breakdown                                │
└────────────────────────────────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `CashFlowKpiCards` | Cards | Total Inflow, Total Outflow, Net Flow |
| `InflowOutflowBarChart` | Bar Chart | Grouped bars per time period |
| `TopUpTable` | Table | Top-up transactions |
| `WithdrawalTable` | Table | Withdrawal transactions |
| `FeeBreakdown` | List / Card | Fee types and totals |

### Data Requirements
- `GET /api/cash-flow/summary` → `{ inflow, outflow, netFlow }`
- `GET /api/cash-flow/chart?range=30d` → `[{ date, inflow, outflow }]`
- `GET /api/cash-flow/top-ups` → top-up records
- `GET /api/cash-flow/withdrawals` → withdrawal records
- `GET /api/cash-flow/fees` → fee breakdown

---

## 📄 Page 3 — Revenue

**Route**: `/revenue`  
**Purpose**: Analyze revenue generation across the platform.

### Layout Zones
```
┌─────────────────────────────────────────────┐
│  Total Revenue KPI Card                     │
├─────────────────────────────────────────────┤
│  Revenue Trend Line Chart                   │
├──────────────────────┬──────────────────────┤
│  Revenue by Product  │  Revenue by Segment  │
└──────────────────────┴──────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `RevenueSummaryKpi` | Card | Total Revenue for selected period |
| `RevenueTrendChart` | Line Chart | Revenue over time |
| `RevenueByProductChart` | Bar / Pie Chart | Revenue split by product/service |
| `RevenueBySegmentChart` | Bar / Donut Chart | Revenue split by user segment |

### Data Requirements
- `GET /api/revenue/summary` → `{ total, period }`
- `GET /api/revenue/trend?range=30d` → `[{ date, amount }]`
- `GET /api/revenue/by-product` → `[{ product, amount }]`
- `GET /api/revenue/by-segment` → `[{ segment, amount }]`

---

## 📄 Page 4 — Users

**Route**: `/users`  
**Purpose**: Understand user base and engagement.

### Layout Zones
```
┌─────────────────────────────────────────────────────┐
│  KPI Cards (3): Total · New Users · Active Users    │
├─────────────────────────────────────────────────────┤
│  User Growth Line Chart                             │
├─────────────────────────────────────────────────────┤
│  Top Users by Spending Table                        │
└─────────────────────────────────────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `UserKpiCards` | Cards | Total, New (period), Active |
| `UserGrowthChart` | Line Chart | Cumulative or new users over time |
| `TopSpendersTable` | Table | User · Total Spent · Transactions Count · Last Active |

### Data Requirements
- `GET /api/users/summary` → `{ total, new, active }`
- `GET /api/users/growth?range=30d` → `[{ date, count }]`
- `GET /api/users/top-spenders?limit=20` → user spending list

---

## 📄 Page 5 — Ledger ⚠️ CRITICAL

**Route**: `/ledger`  
**Purpose**: Financial integrity via double-entry accounting. Every debit has a matching credit.

### Layout Zones
```
┌──────────────────────────────────────────────────────────┐
│  Filters: Date Range · User/Actor · Entry Type           │
│  Search bar                                              │
├──────────────────────────────────────────────────────────┤
│  Double-Entry Ledger Table (paginated)                   │
│  Date · User/Actor · Debit · Credit · Ref ID · Desc     │
└──────────────────────────────────────────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `LedgerFilterBar` | Filter UI | Date range, user selector, entry type dropdown |
| `LedgerSearchInput` | Input | Search by Ref ID or description |
| `LedgerTable` | TanStack Table | Columns: Date · User/Actor · Debit · Credit · Ref ID · Description |
| `LedgerPagination` | Pagination | Page controls |

### Table Column Details
| Column | Type | Notes |
|--------|------|-------|
| Date | DateTime | Formatted timestamp |
| User / Actor | String | User name or "SYSTEM" |
| Debit | Decimal | Formatted currency, red highlight |
| Credit | Decimal | Formatted currency, green highlight |
| Reference ID | String | Linked to transaction |
| Description | String | Human-readable entry note |

### Rules
- Every row must have **either debit or credit**, never both
- Display running balance if available
- Must support filtering by entry type (top-up, withdrawal, fee, refund)

### Data Requirements
- `GET /api/ledger?page=1&limit=50&date=...&user=...&type=...` → paginated ledger entries
- Entry shape: `{ id, date, actor, debit, credit, refId, description }`

---

## 📄 Page 6 — Transactions

**Route**: `/transactions`  
**Purpose**: Monitor all payment activities across the platform.

### Layout Zones
```
┌──────────────────────────────────────────────────────┐
│  Filters: Status · Payment Method · Date Range       │
├──────────────────────────────────────────────────────┤
│  Transactions Table (paginated)                      │
│  ID · User · Amount · Status · Method · Timestamp   │
└──────────────────────────────────────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `TransactionFilterBar` | Filter UI | Status dropdown, payment method dropdown, date picker |
| `TransactionsTable` | TanStack Table | Paginated, sortable |
| `StatusBadge` | Badge | SUCCESS (green) · FAILED (red) · PENDING (yellow) |

### Table Column Details
| Column | Type | Notes |
|--------|------|-------|
| Transaction ID | String | Truncated with copy button |
| User | String | Username / user link |
| Amount | Decimal | Currency formatted |
| Status | Enum | Badge component |
| Payment Method | String | e.g. Bank Transfer, Wallet |
| Timestamp | DateTime | Formatted date + time |

### Data Requirements
- `GET /api/transactions?status=&method=&page=1&limit=50` → paginated list
- Role-based: Admin sees all; user sees own only
- Entry shape: `{ id, user, amount, status, method, timestamp }`

---

## 📄 Page 7 — Audit Log

**Route**: `/audit-log`  
**Purpose**: Track all system and admin changes for accountability.

### Layout Zones
```
┌──────────────────────────────────────────────────────┐
│  Filters: Date · Actor type (admin / system)         │
├──────────────────────────────────────────────────────┤
│  Audit Log Table (paginated)                         │
│  Timestamp · Actor · Action · Description            │
└──────────────────────────────────────────────────────┘
```

### Components
| Component | Type | Details |
|-----------|------|---------|
| `AuditFilterBar` | Filter UI | Date range, actor type |
| `AuditLogTable` | TanStack Table | Read-only, no actions |

### Table Column Details
| Column | Type | Notes |
|--------|------|-------|
| Timestamp | DateTime | Full datetime |
| Actor | String | Admin name or "SYSTEM" |
| Action | String | e.g. `UPDATE_USER`, `DELETE_TRANSACTION` |
| Description | String | Human-readable summary |

### Data Requirements
- `GET /api/audit-log?page=1&limit=50&actor=&date=` → paginated log entries
- Entry shape: `{ id, timestamp, actor, action, description }`

---

## 🎨 UI/UX Standards

| Concern | Guideline |
|---------|-----------|
| Style reference | Stripe Dashboard / Linear |
| Color palette | Neutral dark + accent (avoid loud colors) |
| KPI display | Card with icon, value, delta indicator |
| Charts | Recharts — minimal, grid-free or subtle grid |
| Tables | TanStack Table — sticky header, row hover, pagination |
| Status badges | Color-coded: green/red/yellow |
| Typography | Clean sans-serif (e.g. Inter) |
| Density | Data-dense but readable — avoid excessive whitespace |
| Ledger numbers | Debit = red-tinted · Credit = green-tinted |

---

## ⚙️ Tech Stack Summary

| Concern | Library |
|---------|---------|
| Framework | React (functional components) |
| Data fetching | TanStack Query (`useQuery`, `useMutation`) |
| Tables | TanStack Table |
| Charts | Recharts |
| Routing | React Router v6 |
| State | Local state + TanStack Query cache |

---

## 🔄 Component Reuse Map

```
Shared
├── KpiCard
├── StatusBadge
├── DateRangePicker
├── SearchInput
├── PaginationControls
├── FilterBar (composable)
└── EmptyState / LoadingState / ErrorState

Charts
├── LineChart (Revenue, Growth)
├── BarChart (Cash Flow, Revenue by Product)
└── DonutChart (Revenue by Segment)

Tables (all via TanStack Table)
├── RecentTransactionsTable (Overview)
├── LedgerTable
├── TransactionsTable
├── AuditLogTable
└── TopSpendersTable
```

---

## ✅ Optional Enhancements

- [ ] Dark mode toggle
- [ ] Responsive / mobile-friendly sidebar (drawer)
- [ ] Skeleton loaders for all data-fetching states
- [ ] Empty state illustrations
- [ ] Error boundary components
- [ ] CSV export for Ledger and Transactions
- [ ] Real-time updates (polling or WebSocket) for Transactions
