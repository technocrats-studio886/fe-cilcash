# CilCash — Financial Monitoring Dashboard
## Master Plan v2

---

## Apa itu CilCash?

CilCash adalah **dashboard internal** untuk memonitor seluruh pergerakan keuangan di ekosistem Interdotz.

Pertanyaan yang harus bisa dijawab sistem ini:
- Berapa IDR yang masuk dan keluar platform hari ini?
- Berapa DU yang beredar, diterbitkan, dan dibakar?
- Berapa fee yang berhasil di-charge (= revenue platform)?
- Siapa user terbesar? Transaksi apa yang terjadi?
- Apakah buku keuangan seimbang?

---

## Dua Jenis Uang

| | Nama | Satuan | Asal | Peran |
|--|------|--------|------|-------|
| 🏦 | **Rupiah (IDR)** | `Rp` | Payment service (fiat) | Top-up & withdrawal |
| 🟡 | **Dots Units (DU)** | `DU` | Sistem internal Interdotz | Transaksi & layanan dalam platform |

### Alur Uang

```
[User]
  │
  ├─ Top-up IDR ──► Payment Service ──► DU diterbitkan ──► User Balance (DU)
  │                                          │
  │                                    Platform ambil fee IDR ──► REVENUE
  │
  ├─ Pakai DU ──► Transaksi/Produk
  │                    │
  │              Platform charge fee DU ──► REVENUE
  │
  └─ Withdraw ──► DU dibakar ──► IDR keluar via Payment Service
                                      │
                                Platform ambil fee IDR ──► REVENUE
```

### Aturan Revenue

> ⚠️ DU yang beredar **bukan revenue**. Revenue hanya terhitung saat platform **men-charge fee**.

| Sumber Revenue | Satuan |
|----------------|--------|
| Fee top-up | IDR |
| Fee withdrawal | IDR |
| Fee transaksi DU | DU |
| Fee layanan lain | IDR / DU |

---

## Menu Navigasi

```
CilCash
├── 📊  Overview            — snapshot kondisi platform
├── 💸  Cash Flow           — IDR masuk & keluar (payment service)
├── 🟡  DU Circulation      — DU diterbitkan, beredar, dibakar
├── 📈  Revenue             — fee yang di-charge (pendapatan platform)
├── 👥  Users               — data & aktivitas user
├── 📒  Ledger              — double-entry accounting ⚠️ CRITICAL
├── 🔄  Transactions        — semua transaksi (IDR & DU)
├── 🤝  Affiliate           — affiliator, commission, claim
└── 🔍  Audit Log           — jejak aksi admin & sistem
```

---

## Detail per Halaman

---

### 1. 📊 Overview `/`

**Tujuan**: Snapshot kesehatan finansial platform secara keseluruhan.

#### KPI Cards

| # | Label | Nilai | Keterangan |
|---|-------|-------|-----------|
| 1 | Total Revenue | IDR | Total fee yang di-charge periode ini |
| 2 | Total Users | angka | Semua user terdaftar |
| 3 | Total Transactions | angka | Semua transaksi periode ini |
| 4 | Active Users | angka | User yang bertransaksi di periode ini |

Setiap card menampilkan **delta %** vs periode sebelumnya.

#### Charts

```
┌──────────────────────────────┬─────────────────────────────┐
│  Revenue Trend               │  IDR Cash Flow              │
│  Line chart                  │  Area chart                 │
│  x: tanggal                  │  Inflow (hijau) vs          │
│  y: IDR (fee collected)      │  Outflow (merah)            │
│  periode: 30 hari            │  x: tanggal, y: IDR         │
└──────────────────────────────┴─────────────────────────────┘
```

#### Table — Recent Transactions

```
Kolom: ID · User · Amount · Currency · Status · Method · Timestamp
Baris: 10 transaksi terakhir
```

---

### 2. 💸 Cash Flow `/cash-flow`

**Tujuan**: Monitor seluruh pergerakan IDR — berapa masuk, berapa keluar.

> Fokus halaman ini: **Rupiah (IDR)** via payment service.
> Ada **2 sumber IDR inflow** yang berbeda:
> - **Top-up** → user beli DU, IDR masuk via Midtrans/Trakteer (`Topup` entity)
> - **Direct Payment** → produk Interdotz terima bayaran IDR langsung via Midtrans, tidak melalui DU (`ClientPayment` entity)

#### KPI Cards

| # | Label | Nilai |
|---|-------|-------|
| 1 | Total Inflow (Top-up) | IDR — masuk dari pembelian DU |
| 2 | Total Inflow (Direct Payment) | IDR — masuk dari direct payment produk |
| 3 | Total Inflow | IDR — gabungan keduanya |
| 4 | Total Outflow | IDR — total keluar dari withdrawal ⚠️ coming soon |
| 5 | Net Flow | IDR — inflow dikurangi outflow ⚠️ coming soon |

#### Charts

```
┌─────────────────────────────────────────────────────────────┐
│  Inflow vs Outflow — Bar Chart (stacked)                    │
│  x: tanggal                                                 │
│  bar hijau muda : inflow top-up                             │
│  bar hijau tua  : inflow direct payment                     │
│  bar merah      : outflow (coming soon)                     │
└─────────────────────────────────────────────────────────────┘

┌───────────────────────────┬─────────────────────────────────┐
│  Top-up by Method         │  Direct Payment by Client       │
│  Donut chart              │  Donut chart                    │
│  Bank Transfer / FPX /    │  proporsi per Client/produk     │
│  Card / E-Wallet          │  yang pakai direct payment      │
└───────────────────────────┴─────────────────────────────────┘
```

#### Tables

```
┌───────────────────────────┬─────────────────────────────────┐
│  Top-up Table             │  Withdrawal Table               │
│  User · Rp · Method ·     │  ⚠️ coming soon                 │
│  Status · Timestamp       │  (BE belum implement)           │
└───────────────────────────┴─────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Direct Payment Table                                       │
│  Client · Ref ID · Customer · Rp · Method · Status ·       │
│  Timestamp                                                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Fee Breakdown                                              │
│  Progress bar per jenis fee                                 │
│  Jenis · Rp · %                                            │
└─────────────────────────────────────────────────────────────┘
```

---

### 3. 🟡 DU Circulation `/du-circulation`

**Tujuan**: Monitor pergerakan Dots Units — diterbitkan, beredar, dibakar.

> ⚠️ DU yang beredar adalah **liability** platform (platform "utang" ke user dalam bentuk DU).
> Halaman ini bukan revenue — ini tracking supply & demand DU.

> ℹ️ `CoinType` di BE memiliki `era` (CRISIS / FUTURE) dan `version` (1, 2, 3...).
> Setiap era/versi ditampilkan **terpisah** — tidak digabung menjadi satu angka total.

#### Coin Type Selector / Tab

```
[ All ▾ ]  atau tab:  [ CRISIS v1 ]  [ CRISIS v2 ]  [ FUTURE v1 ]  ...
Semua chart & KPI di bawah mengikuti filter coin type yang dipilih.
```

#### KPI Cards

| # | Label | Nilai |
|---|-------|-------|
| 1 | DU in Circulation | total DU aktif beredar (per coin type) |
| 2 | DU Issued | diterbitkan di periode ini |
| 3 | DU Burned | dibakar (withdrawal / expired) di periode ini |
| 4 | Avg User Balance | rata-rata saldo DU per user |

#### Charts

```
┌─────────────────────────────────────────────────────────────┐
│  DU Supply Over Time — Area Chart (multi-line per coin type)│
│  x: tanggal  │  y: total DU beredar                        │
│  Satu line per era/version aktif, warna berbeda             │
└─────────────────────────────────────────────────────────────┘

┌───────────────────────────┬─────────────────────────────────┐
│  DU Issued vs Burned      │  DU by Era/Version              │
│  Bar chart — harian       │  Donut chart                    │
│  issued topup (biru)      │  proporsi DU beredar per        │
│  issued affiliate (ungu)  │  coin type (era + version)      │
│  burned (abu)             │                                 │
└───────────────────────────┴─────────────────────────────────┘
```

#### Rate Info Bar

```
┌─────────────────────────────────────────────────────────────┐
│  Rate aktif per TopupPackage (price ÷ amount):              │
│  e.g.  Starter: Rp 10.000 / 100 DU = Rp 100/DU             │
│        Pro:     Rp 45.000 / 500 DU = Rp 90/DU              │
│  (read-only, diambil dari TopupPackage yang isActive=true)  │
└─────────────────────────────────────────────────────────────┘
```

#### Table — Top DU Holders

```
Kolom: # · User ID · Nama · Coin Type · DU Balance · DU Spent · Last Active
(bisa difilter per coin type)
```

---

### 4. 📈 Revenue `/revenue`

**Tujuan**: Berapa fee yang berhasil di-charge platform?

> Revenue = fee IDR + fee DU yang di-charge.
> DU beredar bukan revenue. Hanya DU yang di-charge sebagai fee = revenue.

#### KPI Cards

| # | Label | Nilai |
|---|-------|-------|
| 1 | Total Revenue (IDR) | total fee IDR di-charge periode ini |
| 2 | Total Revenue (DU) | total fee DU di-charge periode ini |
| 3 | Growth | % vs periode sebelumnya |

#### Charts

```
┌─────────────────────────────────────────────────────────────┐
│  Revenue Trend — Line Chart                                 │
│  Dua line:                                                  │
│  - IDR fee (kuning/emas)                                   │
│  - DU fee (biru)                                           │
│  x: tanggal  │  y: jumlah fee                              │
└─────────────────────────────────────────────────────────────┘

┌───────────────────────────┬─────────────────────────────────┐
│  Revenue by Fee Type      │  Revenue by Segment             │
│  Bar chart horizontal     │  Donut chart                    │
│  - Top-up fee (IDR)       │  - Enterprise                   │
│  - Withdrawal fee (IDR)   │  - SME                          │
│  - Tx fee (DU)            │  - Individual                   │
│  - Service fee            │  - Government                   │
└───────────────────────────┴─────────────────────────────────┘
```

#### Tables

```
┌───────────────────────────┬─────────────────────────────────┐
│  Fee Type Breakdown       │  Segment Breakdown              │
│  Jenis Fee · Amount ·     │  Segment · Amount ·             │
│  Currency · % share       │  Currency · % share             │
└───────────────────────────┴─────────────────────────────────┘
```

---

### 5. 👥 Users `/users`

**Tujuan**: Siapa usernya, seberapa aktif, dan siapa top spender?

#### KPI Cards

| # | Label | Nilai |
|---|-------|-------|
| 1 | Total Users | semua user terdaftar |
| 2 | New Users | bergabung di periode ini |
| 3 | Active Users | bertransaksi di periode ini |

#### Charts

```
┌─────────────────────────────────────────────────────────────┐
│  User Growth — Line Chart                                   │
│  x: tanggal  │  y: kumulatif total user                    │
└─────────────────────────────────────────────────────────────┘
```

#### Table — Top Users by Spending

```
Kolom: # · User ID · Nama · Total Spent (DU) · Tx Count · DU Balance · Last Active
```

---

### 6. 📒 Ledger `/ledger` ⚠️ CRITICAL

**Tujuan**: Integritas keuangan — setiap sen masuk/keluar bisa di-trace.

Ini adalah **buku besar** platform. Menggunakan sistem double-entry:
setiap transaksi menghasilkan minimal 2 baris (debit + credit yang pasangan).

#### Filter Bar

```
[ Currency ▾ ]  [ Tipe Entry ▾ ]  [ Search: Ref ID / deskripsi / actor ]  [ total: N entries ]
  All · IDR · DU    top-up · withdrawal · fee · refund
```

#### Table

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Date  │  Actor  │  Debit  │  Credit  │  Balance  │  Ref ID  │  Desc  │  Curr  │
├──────────────────────────────────────────────────────────────────────────┤
│  Debit  = merah   — uang keluar dari akun                               │
│  Credit = hijau   — uang masuk ke akun                                  │
│  Balance = running balance setelah baris ini                            │
│  Curr = IDR atau DU                                                     │
└──────────────────────────────────────────────────────────────────────────┘
```

**Aturan:**
- Setiap baris: debit ATAU credit (tidak keduanya sekaligus)
- Setiap transaksi = minimal 2 baris berpasangan
- Running balance selalu tampil
- Pagination: 50 baris per halaman

---

### 7. 🔄 Transactions `/transactions`

**Tujuan**: Monitor semua aktivitas transaksi — top-up, withdrawal, transfer, payment.

#### Filter Bar

```
[ Status ▾ ]  [ Tipe ▾ ]  [ Currency ▾ ]  [ total: N transactions ]
  SUCCESS · PENDING · FAILED   top-up · withdrawal · transfer · payment   IDR · DU · All
```

#### Table

```
┌──────────────────────────────────────────────────────────────────┐
│  Tx ID  │  User  │  Amount  │  Currency  │  Status  │  Method  │  Timestamp  │
├──────────────────────────────────────────────────────────────────┤
│  Amount format: "Rp 50.000" atau "500 DU"                       │
│  Status: badge SUCCESS (hijau) · PENDING (kuning) · FAILED (merah) │
└──────────────────────────────────────────────────────────────────┘
```

---

### 8. 🤝 Affiliate `/affiliate`

**Tujuan**: Monitor program afiliasi — siapa affiliator aktif, berapa commission yang pending/claimed, dan performa referral.

#### KPI Cards

| # | Label | Nilai |
|---|-------|-------|
| 1 | Total Affiliators | jumlah affiliate aktif |
| 2 | Total Commission Pending | DU belum di-claim |
| 3 | Total Commission Claimed | DU sudah di-claim |
| 4 | Total Referrals | total user yang masuk via kode afiliasi |

#### Charts

```
┌───────────────────────────┬─────────────────────────────────┐
│  Commission Issued        │  Top Affiliators                │
│  Bar chart — harian       │  Horizontal bar chart           │
│  DU issued sebagai        │  Top 10 by commission earned    │
│  commission per hari      │                                 │
└───────────────────────────┴─────────────────────────────────┘
```

#### Tables

```
┌─────────────────────────────────────────────────────────────┐
│  Affiliator List                                            │
│  # · User · Code · Referral Count · % Commission ·         │
│  Pending DU · Claimed DU · Status · Last Active            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Commission Claims                                          │
│  Claim ID · Affiliator · Amount (DU) · Status ·            │
│  REQUESTED (kuning) · APPROVED (hijau) · REJECTED (merah)  │
│  Timestamp                                                  │
└─────────────────────────────────────────────────────────────┘
```

---

### 9. 🔍 Audit Log `/audit-log`

**Tujuan**: Rekam jejak semua aksi admin dan sistem.

#### Filter Bar

```
[ Filter by action ]  [ total: N entries ]
```

#### Table

```
┌──────────────────────────────────────────────────────┐
│  Timestamp  │  Actor  │  Action  │  Description      │
└──────────────────────────────────────────────────────┘
```

---

## Format Tampilan Angka

| Konteks | Format | Contoh |
|---------|--------|--------|
| IDR | `Rp 1.250.000` | KPI, tabel, chart label |
| DU | `1.250 DU` | KPI, tabel, chart label |
| Delta positif | `+12,4%` hijau | KPI card |
| Delta negatif | `-3,2%` merah | KPI card |
| Chart axis IDR | `500jt`, `1M` | abbreviated |
| Chart axis DU | `10k DU`, `1M DU` | abbreviated |

---

## Yang Perlu Dikonfirmasi

| # | Pertanyaan |
|---|-----------|
| ✅ 1 | Revenue DU dan IDR — **ditampilkan terpisah** (2 KPI berbeda). Tidak dikonversi karena rate tidak fixed per TopupPackage. |
| ✅ 2 | Rate DU↔IDR — **tidak ada halaman terpisah**, cukup tampil sebagai info di halaman DU Circulation. Rate diambil dari TopupPackage (price ÷ amount). |
| ✅ 3 | DU transfer antar user — **tidak ada fitur ini** di platform. Tidak perlu dipertimbangkan. |
| ✅ 4 | Ledger — **1 tabel gabungan** dengan filter currency (All / IDR / DU). Best practice: semua entry di satu tempat, mudah di-audit, consistent dengan standar accounting software. |
| ✅ 5 | Pagination default — **20 rows** per halaman. |
| ✅ 6 | Commission = bonus DU untuk affiliator, **bukan IDR**. Tidak masuk Cash Flow. Cukup tampil di **DU Circulation** sebagai breakdown "DU Issued from Affiliate" (pakai flag `isAffiliateDu` di UserCoin). |
| ✅ 7 | Halaman Affiliate/Commission — **ada**, ditambahkan sebagai halaman ke-8 `/affiliate`. |
| ✅ 8 | Withdrawal — **belum ada di BE**. Semua section terkait withdrawal di Cash Flow di-mark **coming soon** sampai BE siap. |
| ✅ 9 | ClientPayment — **masuk scope**. Beberapa produk Interdotz support pembayaran direct via Midtrans (bukan DU). Ini IDR cash flow terpisah dari top-up, perlu dimonitor di Cash Flow. |
| ✅ 10 | Multi-CoinType era CRISIS vs FUTURE — **ditampilkan terpisah** di DU Circulation (confirmed). |
