# 🧠 CilCash Dashboard - Product & UI Generation Plan

## 📌 Context
You are building an **internal financial dashboard system** called **CilCash**.

CilCash is NOT a simple analytics dashboard.  
It is a **financial monitoring + ledger system** used to track:

- Revenue
- Cash flow
- Transactions
- User balances
- Internal accounting (double-entry ledger)

The system integrates data from:
- Interdotz (user system)
- Dots Unit (payment/billing system)

---

## 🎯 Goal
Generate a **modern admin dashboard UI (React-based)** that is:

- Clean and minimal
- Data-dense but readable
- Designed for financial monitoring
- Suitable for internal admin usage

---

## 🧩 Core Layout Structure

### 1. Global Layout
- Sidebar (left navigation)
- Topbar (filters + profile)
- Main content area

---

### 2. Sidebar Navigation

Include the following menu:

- Overview
- Cash Flow
- Revenue
- Users
- Ledger
- Transactions
- Audit Log
- Settings

IMPORTANT:
- Highlight **Ledger** as a core feature (financial system, not just analytics)

---

### 3. Topbar

Include:
- Date range picker (Today, 7d, 30d, custom)
- Global search (user / transaction)
- Admin profile dropdown

---

## 📊 Pages Specification

---

### 🏠 Overview Page

Purpose: High-level business health

Components:
- KPI Cards:
  - Total Revenue
  - Total Users
  - Total Transactions
  - Active Users

- Charts:
  - Revenue trend (line chart)
  - Cash flow (inflow vs outflow)

- Table:
  - Recent transactions

---

### 💰 Cash Flow Page

Purpose: Track money movement

Components:
- KPI:
  - Total Inflow
  - Total Outflow
  - Net Flow

- Chart:
  - Inflow vs Outflow (bar chart)

- Breakdown section:
  - Top-up
  - Withdrawals
  - Fees

---

### 📈 Revenue Page

Purpose: Analyze revenue

Components:
- Total revenue KPI
- Revenue trend chart
- Revenue per product
- Revenue per user segment

---

### 👤 Users Page

Purpose: User analytics

Components:
- KPI:
  - Total users
  - New users
  - Active users

- Charts:
  - User growth

- Table:
  - Top users by spending

---

### 📒 Ledger Page (CRITICAL)

Purpose: Financial integrity (double-entry system)

This is NOT optional.

Table structure:
- Date
- User / Actor
- Debit
- Credit
- Reference ID
- Description

Features:
- Filters (date, user, type)
- Search
- Pagination

IMPORTANT:
- Data must reflect **double-entry accounting**
- Every transaction should be traceable

---

### ⚠️ Transactions Page

Purpose: Monitor payment activity

Table:
- Transaction ID
- User
- Amount
- Status (SUCCESS / FAILED / PENDING)
- Payment Method
- Timestamp

Features:
- Filter by status
- Filter by payment method

---

### 🔍 Audit Log Page

Purpose: Track system changes

Table:
- Timestamp
- Actor (admin/system)
- Action
- Description

---

## 🎨 UI/UX Requirements

- Use a modern admin dashboard style (similar to Stripe / Linear)
- Prioritize readability of financial data
- Use cards for KPIs
- Use charts for trends
- Use tables for detailed data

---

## ⚙️ Technical Requirements

- React (functional components)
- TanStack Query for data fetching
- TanStack Table for tables
- Chart library (Recharts or Chart.js)

---

## 🚀 Output Requirements

Generate:

1. Component structure per page
2. Layout structure (JSX)
3. Suggested component hierarchy
4. Example mock data for each page
5. Clean and reusable components

---

## ⚠️ Important Notes

- This is a **financial system**, not just a dashboard
- Accuracy, traceability, and clarity are critical
- Ledger must be treated as a core feature
- Avoid overly decorative UI, prioritize clarity

---

## 🧠 Optional Enhancements

- Dark mode support
- Responsive layout
- Loading & empty states
- Error handling UI