# CilCash — Internal Financial Monitoring Dashboard

## Apa itu CilCash?

CilCash adalah dashboard internal untuk **memonitor pergerakan keuangan** di dalam ekosistem Interdotz.

Sistem ini tidak hanya menampilkan angka — ia harus bisa menjawab:
> "Uang dari mana, masuk ke mana, dalam bentuk apa, dan berapa?"

---

## Dua Jenis Uang di Sistem Ini

| Jenis | Nama | Keterangan |
|-------|------|-----------|
| Internal | **DU (Dots Units)** | Unit internal ekosistem Interdotz. Digunakan untuk transaksi antar user, produk, dan layanan di dalam platform. |
| Fiat | **Rupiah (IDR)** | Mata uang nyata. Masuk/keluar sistem melalui payment service (top-up & withdrawal). |

### Alur Uang (Money Flow)

```
User Top-Up (IDR)
      ↓
  Payment Service
      ↓
  DU diterbitkan → User Balance (DU)
      ↓
  User belanja / transaksi (DU)
      ↓
  Platform menerima revenue (DU / IDR)
      ↓
  User withdraw (DU → IDR)
      ↓
  Payment Service (IDR keluar)
```

CilCash memonitor **semua titik** dalam alur ini.

---

## Sumber Data

| Sumber | Keterangan |
|--------|-----------|
| **Interdotz** | Data user, akun, balance DU |
| **Payment Service** | Data top-up & withdrawal (IDR) |
| **Dots Unit System** | Ledger internal, transaksi DU |

---

## Halaman & Fungsinya

---

### 1. Overview `/`
**Tujuan**: Snapshot kesehatan finansial platform secara keseluruhan.

**KPI Cards:**
- Total Revenue (IDR atau DU — perlu dikonfirmasi)
- Total Users (aktif di sistem)
- Total Transactions (semua transaksi dalam periode)
- Active Users (user yang bertransaksi di periode)

**Charts:**
- Revenue trend (line chart, per hari/minggu)
- Cash Flow ringkas: Inflow vs Outflow (area/bar chart)

**Table:**
- Recent Transactions (10–20 terakhir): ID · User · Amount · Currency · Status · Timestamp

---

### 2. Cash Flow `/cash-flow`
**Tujuan**: Memonitor pergerakan uang masuk dan keluar platform — dalam IDR maupun DU.

**KPI Cards:**
- Total Inflow (IDR — dari top-up)
- Total Outflow (IDR — dari withdrawal)
- Net Flow (IDR)

**Chart:**
- Inflow vs Outflow per hari (bar chart)

**Tables:**
- **Top-up Table**: User · Jumlah IDR · Metode · Status · Tanggal
- **Withdrawal Table**: User · Jumlah IDR · Metode · Status · Tanggal

**Breakdown:**
- Fee Breakdown: jenis fee, jumlah, persentase

---

### 3. Revenue `/revenue`
**Tujuan**: Menganalisis pendapatan platform — darimana revenue berasal.

> Revenue bisa berasal dari fee transaksi, spread konversi DU↔IDR, layanan premium, dll.

**KPI:**
- Total Revenue (dalam IDR atau DU — perlu dikonfirmasi per sumber)

**Charts:**
- Revenue trend over time
- Revenue by Product/Service (bar chart horizontal)
- Revenue by Segment (pie/donut chart)

**Tables:**
- Revenue breakdown per product/segment (category · amount · % share)

---

### 4. Users `/users`
**Tujuan**: Memahami basis user dan aktivitas mereka.

**KPI Cards:**
- Total Users
- New Users (dalam periode)
- Active Users

**Chart:**
- User growth (kumulatif, per hari)

**Table — Top Spenders:**
- User ID · Nama · Total Spent (DU) · Jumlah Transaksi · Last Active

---

### 5. Ledger `/ledger` ⚠️ CRITICAL
**Tujuan**: Integritas finansial via double-entry accounting. Setiap debit harus punya credit pasangan.

Ini bukan sekadar log — ini **buku besar keuangan** platform.

**Filter:**
- Tipe entry: top-up · withdrawal · fee · refund · transfer
- User/Actor
- Search: Ref ID, deskripsi

**Table:**
| Kolom | Keterangan |
|-------|-----------|
| Date | Timestamp entry |
| Actor | Nama user atau "SYSTEM" |
| Debit | Merah — uang keluar dari akun |
| Credit | Hijau — uang masuk ke akun |
| Running Balance | Saldo berjalan |
| Ref ID | Terhubung ke transaction ID |
| Description | Keterangan human-readable |
| Currency | IDR atau DU |

**Aturan:**
- Setiap baris: hanya debit ATAU credit (tidak keduanya)
- Setiap transaksi punya minimal 2 baris (double-entry)
- Harus bisa di-trace ke transaksi asal

---

### 6. Transactions `/transactions`
**Tujuan**: Monitor semua aktivitas pembayaran di platform.

**Filter:**
- Status: SUCCESS · PENDING · FAILED
- Metode: Bank Transfer · E-Wallet · FPX · Card
- Tipe: top-up · withdrawal · transfer

**Table:**
| Kolom | Keterangan |
|-------|-----------|
| Transaction ID | Unique ID |
| User | Nama / ID user |
| Amount | Jumlah + satuan (IDR atau DU) |
| Currency | IDR / DU |
| Status | Badge: SUCCESS / PENDING / FAILED |
| Method | Metode pembayaran |
| Timestamp | Waktu transaksi |

---

### 7. Audit Log `/audit-log`
**Tujuan**: Rekam jejak semua aksi admin dan sistem untuk akuntabilitas.

**Filter:**
- Action type
- Actor (admin / SYSTEM)

**Table:**
| Kolom | Keterangan |
|-------|-----------|
| Timestamp | Waktu kejadian |
| Actor | Admin name atau "SYSTEM" |
| Action | e.g. `APPROVE_WITHDRAWAL`, `UPDATE_USER` |
| Description | Penjelasan aksi |

---

## Hal yang Masih Perlu Dikonfirmasi

1. **Revenue dalam DU atau IDR?** — atau keduanya ditampilkan terpisah?
2. **DU dan IDR ditampilkan berdampingan atau dipisah per halaman?**
3. **Apakah ada halaman konversi DU ↔ IDR?**
4. **Rate konversi DU ke IDR** — apakah fixed atau dinamis?
5. **Pagination**: berapa rows per halaman default?
6. **Role access**: apakah semua admin bisa lihat semua data?

---

## Yang Perlu Dibenahi di Codebase Sekarang

| # | Masalah | Impact |
|---|---------|--------|
| 1 | `fmtCurrency` pakai MYR — harusnya IDR (dan DU terpisah) | Semua angka salah satuan |
| 2 | Cash Flow belum ada Top-up & Withdrawal table | Halaman tidak lengkap |
| 3 | Tidak ada indikator currency (IDR vs DU) di mana pun | User tidak tahu satuan angka |
| 4 | Pagination UI belum ada | Table hanya load 100 rows flat |
| 5 | Date range picker di topbar tidak terhubung ke API | Filter tidak berfungsi |
| 6 | Topbar global search belum fungsional | Feature tidak bisa dipakai |
