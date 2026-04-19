# 🔌 CilCash API Plan

> Derived from `PAGE-PLAN.md`  
> Focus: Analytics, KPI, Ledger, and Transaction endpoints for the Dashboard  
> Base URL: `/api/v1` (Assumed)

This document outlines the API endpoints, request parameters, and response schemas required to power the frontend components described in the page plan.

---

## 📊 1. Overview & Dashboard Analytics

### 1.1 Get Dashboard KPIs
Retrieves high-level Key Performance Indicators for the overview page.

- **Endpoint**: `GET /api/overview/kpis`
- **Query Parameters**:
  - `range` (string, optional): Time range filter (e.g., `today`, `7d`, `30d`, `custom`). Defaults to `30d`.
  - `startDate` (ISO 8601 string, optional): Used with `range=custom`.
  - `endDate` (ISO 8601 string, optional): Used with `range=custom`.
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": {
      "totalRevenue": 1250000.00,
      "totalUsers": 1450,
      "totalTransactions": 8420,
      "activeUsers": 1200,
      "deltas": {
        "revenue": 5.2, // Percentage change compared to previous period
        "users": 1.5,
        "transactions": -2.1,
        "activeUsers": 3.4
      }
    }
  }
  ```

### 1.2 Get Revenue Trend
Retrieves time-series data for the revenue trend chart.

- **Endpoint**: `GET /api/overview/revenue-trend`
- **Query Parameters**:
  - `range` (string, required): e.g., `7d`, `30d`, `1y`.
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      { "date": "2023-10-01", "amount": 4500.00 },
      { "date": "2023-10-02", "amount": 5200.00 }
      // ...
    ]
  }
  ```

### 1.3 Get Cash Flow Chart Data
Retrieves time-series data comparing inflows and outflows.

- **Endpoint**: `GET /api/overview/cash-flow`
- **Query Parameters**:
  - `range` (string, required): e.g., `7d`, `30d`.
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      { "date": "2023-10-01", "inflow": 10000.00, "outflow": 5500.00 },
      { "date": "2023-10-02", "inflow": 12000.00, "outflow": 6000.00 }
      // ...
    ]
  }
  ```

---

## 💸 2. Cash Flow Deep Dive

### 2.1 Get Cash Flow Summary
Retrieves KPI totals specifically for the Cash Flow page.

- **Endpoint**: `GET /api/cash-flow/summary`
- **Query Parameters**:
  - `range` (string, optional): Default `30d`.
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": {
      "totalInflow": 350000.00,
      "totalOutflow": 210000.00,
      "netFlow": 140000.00,
      "deltas": {
        "inflow": 4.5,
        "outflow": -1.2,
        "netFlow": 6.8
      }
    }
  }
  ```

### 2.2 Get Fees Breakdown
Retrieves aggregate fee data by category.

- **Endpoint**: `GET /api/cash-flow/fees`
- **Query Parameters**:
  - `range` (string, optional): Default `30d`.
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      { "type": "Withdrawal Fee", "amount": 1500.00, "percentage": 60 },
      { "type": "Transfer Fee", "amount": 1000.00, "percentage": 40 }
    ]
  }
  ```

---

## 💰 3. Revenue Analysis

### 3.1 Get Revenue Summary
- **Endpoint**: `GET /api/revenue/summary`
- **Query Parameters**: `range` (string)
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": {
      "total": 1250000.00,
      "period": "Last 30 Days",
      "delta": 5.2
    }
  }
  ```

### 3.2 Get Revenue by Product / Segment
Retrieves categorical splits of revenue.

- **Endpoints**: 
  - `GET /api/revenue/by-product`
  - `GET /api/revenue/by-segment`
- **Query Parameters**: `range` (string)
- **Response Schema (By Product)**:
  ```json
  {
    "success": true,
    "data": [
      { "product": "Premium Subscription", "amount": 800000.00, "percentage": 64 },
      { "product": "Transaction Fees", "amount": 450000.00, "percentage": 36 }
    ]
  }
  ```

---

## 👥 4. User Analytics

### 4.1 Get User Summary & Growth
- **Endpoints**: 
  - `GET /api/users/summary` (Returns `{ total, new, active }`)
  - `GET /api/users/growth?range=30d` (Returns array of `{ date, count }`)

### 4.2 Get Top Spenders
- **Endpoint**: `GET /api/users/top-spenders`
- **Query Parameters**: `limit` (number, default 20), `range` (string)
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      {
        "userId": "usr_123",
        "name": "Acme Corp",
        "totalSpent": 54000.00,
        "transactionCount": 142,
        "lastActive": "2023-10-15T14:30:00Z"
      }
      // ...
    ]
  }
  ```

---

## 📓 5. Ledger & Transactions (Paginated Lists)

### 5.1 Get Ledger Entries
Fetches the strict double-entry ledger data.

- **Endpoint**: `GET /api/ledger`
- **Query Parameters**:
  - `page` (number, default 1)
  - `limit` (number, default 50)
  - `dateFrom` (ISO 8601 string, optional)
  - `dateTo` (ISO 8601 string, optional)
  - `user` (string, optional): Filter by actor/user ID.
  - `type` (string, optional): Filter by entry type (e.g., `top-up`, `withdrawal`, `fee`, `refund`).
  - `search` (string, optional): Search by `refId` or `description`.
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "ldg_88990",
        "date": "2023-10-15T10:05:00Z",
        "actor": "user_456",
        "debit": 0.00,
        "credit": 500.00,
        "refId": "trx_99012",
        "description": "Account Top-up via Bank Transfer",
        "type": "top-up",
        "runningBalance": 12500.00
      }
    ],
    "meta": {
      "currentPage": 1,
      "totalPages": 45,
      "totalRecords": 2250
    }
  }
  ```

### 5.2 Get Transactions
Fetches detailed payment activities.

- **Endpoint**: `GET /api/transactions`
- **Query Parameters**:
  - `page`, `limit`
  - `status` (string, optional): `SUCCESS`, `PENDING`, `FAILED`
  - `method` (string, optional): e.g., `bank_transfer`, `wallet`
  - `dateFrom`, `dateTo`
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "trx_99012",
        "userId": "user_456",
        "userName": "Jane Doe",
        "amount": 500.00,
        "currency": "USD",
        "status": "SUCCESS",
        "method": "Bank Transfer",
        "timestamp": "2023-10-15T10:05:00Z"
      }
    ],
    "meta": {
      "currentPage": 1,
      "totalPages": 120,
      "totalRecords": 6000
    }
  }
  ```

---

## 🛡️ 6. Audit Log

### 6.1 Get Audit Logs
- **Endpoint**: `GET /api/audit-log`
- **Query Parameters**:
  - `page`, `limit`
  - `actor` (string, optional): Filter by admin ID or "SYSTEM"
  - `dateFrom`, `dateTo`
  - `action` (string, optional)
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "aud_11223",
        "timestamp": "2023-10-15T09:00:00Z",
        "actorId": "adm_001",
        "actorName": "Super Admin",
        "action": "UPDATE_USER_STATUS",
        "description": "Changed user_456 status from PENDING to ACTIVE"
      }
    ],
    "meta": {
      "currentPage": 1,
      "totalPages": 10,
      "totalRecords": 450
    }
  }
  ```

---

## 📝 General Data Structures & Error Handling

### Standard Error Response Schema
For cases where a request fails (e.g., validation error, not found, unauthorized).

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid date format provided for 'dateFrom'",
    "details": [
      {
        "field": "dateFrom",
        "issue": "Must be a valid ISO 8601 date string"
      }
    ]
  }
}
```

### POST/PUT Requests (Example: Generating an Export/Report)
While the dashboard is primarily read-only for analytics, exporting reports might require POST requests to initiate async jobs.

- **Endpoint**: `POST /api/reports/export`
- **Request Body Schema**:
  ```json
  {
    "reportType": "ledger", // 'ledger', 'transactions', 'users'
    "format": "csv",        // 'csv', 'pdf'
    "filters": {
      "dateFrom": "2023-01-01T00:00:00Z",
      "dateTo": "2023-10-31T23:59:59Z",
      "status": "SUCCESS"
    }
  }
  ```
- **Response Schema**:
  ```json
  {
    "success": true,
    "data": {
      "jobId": "job_887766",
      "status": "PROCESSING",
      "message": "Report generation started. Check back later or wait for email."
    }
  }
  ```
