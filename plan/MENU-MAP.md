# CilCash — Menu Map & Data Visualization Plan

> Prinsip: setiap halaman harus bisa menjawab satu pertanyaan bisnis yang jelas.

---

## 🗂️ Struktur Menu

```
CilCash
├── 📊  Overview
├── 💸  Cash Flow          ← IDR: uang masuk & keluar (payment service)
├── 🟡  DU Circulation     ← DU: pergerakan unit internal
├── 📈  Revenue            ← pendapatan platform (fee, spread, dll)
├── 👥  Users              ← data & aktivitas user
├── 📒  Ledger             ← double-entry accounting (CRITICAL)
├── 🔄  Transactions       ← semua transaksi (IDR & DU)
└── 🔍  Audit Log          ← jejak aksi admin & sistem
```

---

## 📄 Halaman per Halaman

---

### 1. 📊 Overview `/`
> **Pertanyaan**: "Bagaimana kondisi platform hari ini?"

#### KPI Cards (4)
| Card | Nilai | Delta |
|------|-------|-------|
| Total Revenue | IDR | vs periode lalu |
| Total Users | angka | vs periode lalu |
| Total Transactions | angka | vs periode lalu |
| Active Users | angka | vs periode lalu |

#### Charts
```
┌─────────────────────────────┬──────────────────────────────┐
│  Revenue Trend              │  Net Cash Flow               │
│  Line chart — IDR/hari      │  Area chart — inflow/outflow │
│  x: tanggal, y: IDR         │  x: tanggal, y: IDR          │
└─────────────────────────────┴──────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│  Recent Transactions Table (10 terakhir)                    │
│  ID · User · Amount · Currency · Status · Method · Time    │
└─────────────────────────────────────────────────────────────┘
```

---

### 2. 💸 Cash Flow `/cash-flow`
> **Pertanyaan**: "Berapa IDR yang masuk & keluar platform hari ini?"

Fokus: pergerakan **Rupiah (IDR)** via payment service.

#### KPI Cards (3)
| Card | Nilai |
|------|-------|
| Total Inflow | IDR (dari top-up) |
| Total Outflow | IDR (dari withdrawal) |
| Net Flow | IDR (inflow − outflow) |

#### Charts
```
┌─────────────────────────────────────────────────────────────┐
│  Inflow vs Outflow — Bar Chart                              │
│  Grouped bar per hari: inflow (hijau) vs outflow (merah)   │
│  x: tanggal, y: IDR                                        │
└─────────────────────────────────────────────────────────────┘
┌────────────────────────┬────────────────────────────────────┐
│  Top-up Breakdown      │  Withdrawal Breakdown              │
│  Pie/donut — per       │  Pie/donut — per metode            │
│  metode pembayaran     │  (bank transfer, e-wallet, dll)    │
└────────────────────────┴────────────────────────────────────┘
```

#### Tables
```
┌────────────────────────┬────────────────────────────────────┐
│  Top-up Table          │  Withdrawal Table                  │
│  User · IDR · Method · │  User · IDR · Method ·             │
│  Status · Timestamp    │  Status · Timestamp                │
└────────────────────────┴────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│  Fee Breakdown                                              │
│  Progress bar per jenis: Transaction Fee, Service Fee, dll  │
└─────────────────────────────────────────────────────────────┘
```

---

### 3. 🟡 DU Circulation `/du-circulation`
> **Pertanyaan**: "Berapa DU yang beredar, diterbitkan, dan dibakar hari ini?"

Fokus: pergerakan **Dots Units (DU)** — unit internal platform.

#### KPI Cards (4)
| Card | Nilai |
|------|-------|
| DU in Circulation | total DU beredar |
| DU Issued | diterbitkan di periode ini |
| DU Burned | dibakar (withdrawal/expired) |
| Avg User Balance | rata-rata saldo DU per user |

#### Charts
```
┌─────────────────────────────────────────────────────────────┐
│  DU Circulation Over Time — Area Chart                      │
│  x: tanggal, y: total DU beredar                           │
└─────────────────────────────────────────────────────────────┘
┌──────────────────────────────┬──────────────────────────────┐
│  DU Issued vs Burned         │  DU Usage by Category        │
│  Bar chart — harian          │  Pie — produk/layanan apa    │
│  issued (biru) vs burned     │  yang paling banyak pakai DU │
│  (abu)                       │                              │
└──────────────────────────────┴──────────────────────────────┘
```

#### Table
```
┌─────────────────────────────────────────────────────────────┐
│  Top DU Holders                                             │
│  Rank · User · DU Balance · DU Spent · Last Active         │
└─────────────────────────────────────────────────────────────┘
```

---

### 4. 📈 Revenue `/revenue`
> **Pertanyaan**: "Berapa fee yang berhasil di-charge platform?"

⚠️ **Penting**: DU yang beredar di sistem BUKAN revenue.
Revenue hanya terhitung saat platform **men-charge fee** — baik dari transaksi DU maupun dari layanan IDR.

**Sumber Revenue:**
| Sumber | Satuan | Contoh |
|--------|--------|--------|
| Fee transaksi DU | DU | charge saat user pakai DU untuk beli/transfer |
| Fee top-up | IDR | potongan saat user top-up Rupiah |
| Fee withdrawal | IDR | potongan saat user withdraw ke rekening |
| Fee layanan lain | IDR / DU | premium plan, verifikasi, dll |

#### KPI Cards (3)
| Card | Nilai |
|------|-------|
| Total Revenue (IDR) | total fee IDR yang di-charge |
| Total Revenue (DU) | total fee DU yang di-charge |
| Revenue Growth | % vs periode lalu |

#### Charts
```
┌─────────────────────────────────────────────────────────────┐
│  Revenue Trend — Line Chart                                 │
│  Dua line: IDR fee (kuning) + DU fee (biru)                │
│  x: tanggal, y: jumlah fee                                 │
└─────────────────────────────────────────────────────────────┘
┌──────────────────────────────┬──────────────────────────────┐
│  Revenue by Fee Type         │  Revenue by Segment          │
│  Bar chart horizontal        │  Donut chart                 │
│  tx fee · topup fee ·        │  per segmen user             │
│  withdrawal fee · dll        │                              │
└──────────────────────────────┴──────────────────────────────┘
```

#### Tables
```
┌──────────────────────────────┬──────────────────────────────┐
│  Fee Type Breakdown          │  Segment Breakdown           │
│  Jenis · Amount · Currency · │  Segment · Amount ·          │
│  % share                     │  Currency · % share          │
└──────────────────────────────┴──────────────────────────────┘
```

---

### 5. 👥 Users `/users`
> **Pertanyaan**: "Siapa usernya dan seberapa aktif?"

#### KPI Cards (3)
| Card | Nilai |
|------|-------|
| Total Users | angka |
| New Users | angka di periode ini |
| Active Users | yang bertransaksi di periode |

#### Charts
```
┌─────────────────────────────────────────────────────────────┐
│  User Growth — Line Chart                                   │
│  x: tanggal, y: kumulatif user                             │
└─────────────────────────────────────────────────────────────┘
```

#### Table
```
┌─────────────────────────────────────────────────────────────┐
│  Top Users by Spending                                      │
│  # · User ID · Nama · Total Spent (DU) · Tx Count ·        │
│  DU Balance · Last Active                                   │
└─────────────────────────────────────────────────────────────┘
```

---

### 6. 📒 Ledger `/ledger` ⚠️ CRITICAL
> **Pertanyaan**: "Setiap sen masuk/keluar kemana? Apakah buku seimbang?"

Double-entry accounting. Ini inti dari sistem keuangan.

#### Filter Bar
- Entry type: top-up · withdrawal · fee · refund · transfer
- Search: Ref ID, deskripsi, actor

#### Table
```
┌────────────────────────────────────────────────────────────────────┐
│  Date · Actor · Debit · Credit · Balance · Ref ID · Desc · Curr   │
│                                                                    │
│  Debit  = merah  (uang keluar dari akun)                          │
│  Credit = hijau  (uang masuk ke akun)                             │
│  Balance = running balance setelah entry                          │
│  Currency = IDR atau DU                                           │
└────────────────────────────────────────────────────────────────────┘
```

**Aturan wajib:**
- Tiap baris: debit ATAU credit saja
- Tiap transaksi = minimal 2 baris (pasangan debit-credit)
- Running balance selalu tampil
- Pagination (50 per halaman)

---

### 7. 🔄 Transactions `/transactions`
> **Pertanyaan**: "Transaksi apa saja yang terjadi?"

Semua transaksi dari kedua sistem (IDR & DU).

#### Filter Bar
- Status: SUCCESS · PENDING · FAILED
- Tipe: top-up · withdrawal · transfer · payment
- Currency: IDR · DU · All

#### Table
```
┌──────────────────────────────────────────────────────────────┐
│  Tx ID · User · Amount · Currency · Status · Method · Time  │
│                                                              │
│  Amount ditampilkan dengan satuannya: "Rp 50.000" atau      │
│  "500 DU"                                                    │
└──────────────────────────────────────────────────────────────┘
```

---

### 8. 🔍 Audit Log `/audit-log`
> **Pertanyaan**: "Siapa yang melakukan apa di sistem ini?"

#### Filter Bar
- Action type
- Actor type: admin · SYSTEM

#### Table
```
┌──────────────────────────────────────────────────────────────┐
│  Timestamp · Actor · Action · Description                   │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔢 Currency Display Rules

| Konteks | Format |
|---------|--------|
| IDR | `Rp 1.250.000` |
| DU | `1.250 DU` |
| Mixed table | kolom **Amount** + kolom **Currency** terpisah |
| Chart | label axis menyebut satuan: `IDR (juta)` atau `DU` |

---

## ❓ Yang Masih Perlu Dikonfirmasi

1. **DU Circulation** — halaman sendiri atau digabung ke Cash Flow?
2. **Revenue** — fee DU dan fee IDR ditampilkan terpisah (2 KPI) atau dikonversi ke satu satuan?
3. **Fee DU** — nilai DU fee, apakah dikonversi ke IDR untuk pelaporan, atau tetap dalam DU?
4. **Transactions** — DU transfer antar user apakah masuk di tabel Transactions?
5. **Ledger** — satu ledger gabungan (IDR + DU) atau dipisah?
