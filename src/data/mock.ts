// ─── Helpers ────────────────────────────────────────────────────
function daysAgo(n: number): string {
  const d = new Date('2026-04-14T00:00:00')
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

function ts(daysBack: number, h = 10, m = 30): string {
  const d = new Date('2026-04-14T00:00:00')
  d.setDate(d.getDate() - daysBack)
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

// ─── Overview KPIs ──────────────────────────────────────────────
export const overviewKpis = [
  { label: 'Total Revenue', value: 1_284_500, delta: 12.4, prefix: 'RP ', icon: 'banknote' as const },
  { label: 'Total Users', value: 3_842, delta: 8.2, icon: 'users' as const },
  { label: 'Total Transactions', value: 18_493, delta: 5.7, icon: 'arrow-left-right' as const },
  { label: 'Active Users', value: 1_206, delta: -2.1, icon: 'activity' as const },
]

// ─── Revenue Trend (30 days) ────────────────────────────────────
export const revenueTrend = Array.from({ length: 30 }, (_, i) => {
  const base = 38000 + Math.sin(i * 0.4) * 8000 + i * 200
  return { date: daysAgo(29 - i), amount: Math.round(base + Math.random() * 4000) }
})

// ─── Cash Flow (30 days) ────────────────────────────────────────
export const cashFlowTrend = Array.from({ length: 30 }, (_, i) => {
  const inflow = 42000 + Math.sin(i * 0.3) * 10000 + Math.random() * 5000
  const outflow = 28000 + Math.cos(i * 0.5) * 7000 + Math.random() * 3000
  return {
    date: daysAgo(29 - i),
    inflow: Math.round(inflow),
    outflow: Math.round(outflow),
  }
})

export const cashFlowKpis = {
  inflow: 1_540_200,
  outflow: 987_300,
  netFlow: 552_900,
}

// ─── Cash Flow Breakdown ───────────────────────────────────────
export const topUps = [
  { id: 'TU-001', user: 'Ahmad Razak', amount: 5000, method: 'FPX', date: ts(0, 14, 22) },
  { id: 'TU-002', user: 'Siti Aminah', amount: 2500, method: 'Bank Transfer', date: ts(0, 11, 5) },
  { id: 'TU-003', user: 'Lim Wei Jun', amount: 10000, method: 'FPX', date: ts(1, 9, 45) },
  { id: 'TU-004', user: 'Raj Kumar', amount: 3200, method: 'Card', date: ts(1, 16, 30) },
  { id: 'TU-005', user: 'Nor Azizah', amount: 1800, method: 'FPX', date: ts(2, 10, 12) },
  { id: 'TU-006', user: 'Chen Mei Ling', amount: 7500, method: 'Bank Transfer', date: ts(2, 8, 55) },
  { id: 'TU-007', user: 'Mohd Faris', amount: 4200, method: 'FPX', date: ts(3, 15, 20) },
  { id: 'TU-008', user: 'Tan Jia Hui', amount: 6000, method: 'Card', date: ts(3, 11, 10) },
]

export const withdrawals = [
  { id: 'WD-001', user: 'Ahmad Razak', amount: 3000, method: 'Bank Transfer', date: ts(0, 12, 0) },
  { id: 'WD-002', user: 'Lim Wei Jun', amount: 5000, method: 'Bank Transfer', date: ts(1, 14, 30) },
  { id: 'WD-003', user: 'Siti Aminah', amount: 1200, method: 'E-Wallet', date: ts(2, 9, 15) },
  { id: 'WD-004', user: 'Raj Kumar', amount: 2800, method: 'Bank Transfer', date: ts(2, 16, 45) },
  { id: 'WD-005', user: 'Nor Azizah', amount: 900, method: 'E-Wallet', date: ts(3, 10, 30) },
  { id: 'WD-006', user: 'Chen Mei Ling', amount: 4500, method: 'Bank Transfer', date: ts(4, 11, 20) },
]

export const feesBreakdown = [
  { type: 'Transaction Fee', amount: 24_500, percentage: 48.2 },
  { type: 'Service Fee', amount: 15_800, percentage: 31.1 },
  { type: 'Withdrawal Fee', amount: 7_200, percentage: 14.2 },
  { type: 'Late Payment Fee', amount: 3_300, percentage: 6.5 },
]

// ─── Revenue Breakdown ─────────────────────────────────────────
export const revenueByProduct = [
  { product: 'Passport Services', amount: 485_200, color: '#4fb8b2' },
  { product: 'Identity Verification', amount: 342_100, color: '#328f97' },
  { product: 'Coin Exchange', amount: 278_400, color: '#6ec89a' },
  { product: 'Premium Plans', amount: 178_800, color: '#2f6a4a' },
]

export const revenueBySegment = [
  { segment: 'Enterprise', amount: 542_000, color: '#4fb8b2' },
  { segment: 'SME', amount: 384_200, color: '#328f97' },
  { segment: 'Individual', amount: 248_300, color: '#6ec89a' },
  { segment: 'Government', amount: 110_000, color: '#2f6a4a' },
]

// ─── Users ──────────────────────────────────────────────────────
export const userKpis = {
  total: 3_842,
  new: 287,
  active: 1_206,
}

export const userGrowth = Array.from({ length: 30 }, (_, i) => ({
  date: daysAgo(29 - i),
  count: 3200 + Math.round(i * 22 + Math.random() * 40),
}))

export const topSpenders = [
  { user: 'Ahmad Razak', email: 'ahmad@corp.my', totalSpent: 128_400, txCount: 342, lastActive: ts(0, 15, 30) },
  { user: 'Lim Wei Jun', email: 'weijun@biz.com', totalSpent: 96_200, txCount: 287, lastActive: ts(0, 12, 0) },
  { user: 'Siti Aminah', email: 'siti@enterprise.my', totalSpent: 84_700, txCount: 198, lastActive: ts(1, 9, 45) },
  { user: 'Chen Mei Ling', email: 'meiling@trade.com', totalSpent: 72_300, txCount: 165, lastActive: ts(1, 16, 20) },
  { user: 'Raj Kumar', email: 'raj@solutions.my', totalSpent: 65_800, txCount: 143, lastActive: ts(0, 11, 30) },
  { user: 'Nor Azizah', email: 'azizah@gov.my', totalSpent: 54_100, txCount: 122, lastActive: ts(2, 14, 10) },
  { user: 'Mohd Faris', email: 'faris@sme.my', totalSpent: 48_900, txCount: 108, lastActive: ts(2, 10, 0) },
  { user: 'Tan Jia Hui', email: 'jiahui@fintech.com', totalSpent: 42_600, txCount: 95, lastActive: ts(3, 8, 45) },
  { user: 'Aisha Karim', email: 'aisha@corp.my', totalSpent: 38_200, txCount: 87, lastActive: ts(3, 13, 15) },
  { user: 'Wong Kah Yee', email: 'kahyee@digital.my', totalSpent: 35_400, txCount: 79, lastActive: ts(4, 11, 30) },
]

// ─── Transactions ───────────────────────────────────────────────
export type TxStatus = 'SUCCESS' | 'FAILED' | 'PENDING'
export type PaymentMethod = 'FPX' | 'Card' | 'Bank Transfer' | 'E-Wallet'

export interface Transaction {
  id: string
  user: string
  amount: number
  status: TxStatus
  method: PaymentMethod
  timestamp: string
}

const statuses: TxStatus[] = ['SUCCESS', 'SUCCESS', 'SUCCESS', 'SUCCESS', 'PENDING', 'FAILED']
const methods: PaymentMethod[] = ['FPX', 'Card', 'Bank Transfer', 'E-Wallet']
const names = [
  'Ahmad Razak', 'Siti Aminah', 'Lim Wei Jun', 'Raj Kumar', 'Nor Azizah',
  'Chen Mei Ling', 'Mohd Faris', 'Tan Jia Hui', 'Aisha Karim', 'Wong Kah Yee',
  'Nurul Iman', 'Lee Chong Wei', 'Priya Devi', 'Hafiz Rahman', 'Yong Siew Fong',
]

export const transactions: Transaction[] = Array.from({ length: 50 }, (_, i) => ({
  id: `TXN-${String(20000 + i).padStart(6, '0')}`,
  user: names[i % names.length]!,
  amount: Math.round((500 + Math.random() * 9500) * 100) / 100,
  status: statuses[i % statuses.length]!,
  method: methods[i % methods.length]!,
  timestamp: ts(Math.floor(i / 4), 8 + (i % 12), (i * 7) % 60),
}))

export const recentTransactions = transactions.slice(0, 8)

// ─── Ledger (Double-Entry) ──────────────────────────────────────
export interface LedgerEntry {
  id: string
  date: string
  actor: string
  debit: number | null
  credit: number | null
  refId: string
  description: string
  type: string
}

export const ledgerEntries: LedgerEntry[] = [
  { id: 'LE-001', date: ts(0, 14, 22), actor: 'Ahmad Razak', debit: null, credit: 5000, refId: 'TU-001', description: 'Top-up via FPX', type: 'top-up' },
  { id: 'LE-002', date: ts(0, 14, 22), actor: 'SYSTEM', debit: 5000, credit: null, refId: 'TU-001', description: 'Cash received — FPX top-up', type: 'top-up' },
  { id: 'LE-003', date: ts(0, 12, 0), actor: 'Ahmad Razak', debit: 3000, credit: null, refId: 'WD-001', description: 'Withdrawal to bank', type: 'withdrawal' },
  { id: 'LE-004', date: ts(0, 12, 0), actor: 'SYSTEM', debit: null, credit: 3000, refId: 'WD-001', description: 'Cash disbursed — bank withdrawal', type: 'withdrawal' },
  { id: 'LE-005', date: ts(0, 11, 5), actor: 'Siti Aminah', debit: null, credit: 2500, refId: 'TU-002', description: 'Top-up via Bank Transfer', type: 'top-up' },
  { id: 'LE-006', date: ts(0, 11, 5), actor: 'SYSTEM', debit: 2500, credit: null, refId: 'TU-002', description: 'Cash received — Bank transfer', type: 'top-up' },
  { id: 'LE-007', date: ts(0, 10, 30), actor: 'SYSTEM', debit: 25, credit: null, refId: 'FEE-001', description: 'Transaction fee charged', type: 'fee' },
  { id: 'LE-008', date: ts(0, 10, 30), actor: 'Ahmad Razak', debit: null, credit: 25, refId: 'FEE-001', description: 'Transaction fee — user deducted', type: 'fee' },
  { id: 'LE-009', date: ts(1, 9, 45), actor: 'Lim Wei Jun', debit: null, credit: 10000, refId: 'TU-003', description: 'Top-up via FPX', type: 'top-up' },
  { id: 'LE-010', date: ts(1, 9, 45), actor: 'SYSTEM', debit: 10000, credit: null, refId: 'TU-003', description: 'Cash received — FPX top-up', type: 'top-up' },
  { id: 'LE-011', date: ts(1, 14, 30), actor: 'Lim Wei Jun', debit: 5000, credit: null, refId: 'WD-002', description: 'Withdrawal to bank', type: 'withdrawal' },
  { id: 'LE-012', date: ts(1, 14, 30), actor: 'SYSTEM', debit: null, credit: 5000, refId: 'WD-002', description: 'Cash disbursed — bank withdrawal', type: 'withdrawal' },
  { id: 'LE-013', date: ts(1, 16, 30), actor: 'Raj Kumar', debit: null, credit: 3200, refId: 'TU-004', description: 'Top-up via Card', type: 'top-up' },
  { id: 'LE-014', date: ts(1, 16, 30), actor: 'SYSTEM', debit: 3200, credit: null, refId: 'TU-004', description: 'Cash received — Card top-up', type: 'top-up' },
  { id: 'LE-015', date: ts(2, 10, 12), actor: 'Nor Azizah', debit: null, credit: 1800, refId: 'TU-005', description: 'Top-up via FPX', type: 'top-up' },
  { id: 'LE-016', date: ts(2, 10, 12), actor: 'SYSTEM', debit: 1800, credit: null, refId: 'TU-005', description: 'Cash received — FPX top-up', type: 'top-up' },
  { id: 'LE-017', date: ts(2, 9, 15), actor: 'Siti Aminah', debit: 1200, credit: null, refId: 'WD-003', description: 'Withdrawal to E-Wallet', type: 'withdrawal' },
  { id: 'LE-018', date: ts(2, 9, 15), actor: 'SYSTEM', debit: null, credit: 1200, refId: 'WD-003', description: 'Cash disbursed — E-Wallet withdrawal', type: 'withdrawal' },
  { id: 'LE-019', date: ts(2, 8, 55), actor: 'Chen Mei Ling', debit: null, credit: 7500, refId: 'TU-006', description: 'Top-up via Bank Transfer', type: 'top-up' },
  { id: 'LE-020', date: ts(2, 8, 55), actor: 'SYSTEM', debit: 7500, credit: null, refId: 'TU-006', description: 'Cash received — Bank transfer', type: 'top-up' },
  { id: 'LE-021', date: ts(2, 16, 45), actor: 'Raj Kumar', debit: 2800, credit: null, refId: 'WD-004', description: 'Withdrawal to bank', type: 'withdrawal' },
  { id: 'LE-022', date: ts(2, 16, 45), actor: 'SYSTEM', debit: null, credit: 2800, refId: 'WD-004', description: 'Cash disbursed — bank withdrawal', type: 'withdrawal' },
  { id: 'LE-023', date: ts(3, 10, 20), actor: 'SYSTEM', debit: 50, credit: null, refId: 'FEE-002', description: 'Service fee charged', type: 'fee' },
  { id: 'LE-024', date: ts(3, 10, 20), actor: 'Lim Wei Jun', debit: null, credit: 50, refId: 'FEE-002', description: 'Service fee — user deducted', type: 'fee' },
  { id: 'LE-025', date: ts(3, 15, 20), actor: 'Mohd Faris', debit: null, credit: 4200, refId: 'TU-007', description: 'Top-up via FPX', type: 'top-up' },
  { id: 'LE-026', date: ts(3, 15, 20), actor: 'SYSTEM', debit: 4200, credit: null, refId: 'TU-007', description: 'Cash received — FPX top-up', type: 'top-up' },
  { id: 'LE-027', date: ts(3, 11, 10), actor: 'Tan Jia Hui', debit: null, credit: 6000, refId: 'TU-008', description: 'Top-up via Card', type: 'top-up' },
  { id: 'LE-028', date: ts(3, 11, 10), actor: 'SYSTEM', debit: 6000, credit: null, refId: 'TU-008', description: 'Cash received — Card top-up', type: 'top-up' },
  { id: 'LE-029', date: ts(4, 11, 20), actor: 'Chen Mei Ling', debit: 4500, credit: null, refId: 'WD-006', description: 'Withdrawal to bank', type: 'withdrawal' },
  { id: 'LE-030', date: ts(4, 11, 20), actor: 'SYSTEM', debit: null, credit: 4500, refId: 'WD-006', description: 'Cash disbursed — bank withdrawal', type: 'withdrawal' },
]

// ─── Audit Log ──────────────────────────────────────────────────
export interface AuditEntry {
  id: string
  timestamp: string
  actor: string
  actorType: 'admin' | 'system'
  action: string
  description: string
}

export const auditLog: AuditEntry[] = [
  { id: 'AU-001', timestamp: ts(0, 15, 42), actor: 'admin@cilcash.my', actorType: 'admin', action: 'APPROVE_WITHDRAWAL', description: 'Approved withdrawal WD-001 for Ahmad Razak (RP 3,000)' },
  { id: 'AU-002', timestamp: ts(0, 14, 30), actor: 'SYSTEM', actorType: 'system', action: 'PROCESS_TOPUP', description: 'Processed FPX top-up TU-001 for Ahmad Razak (RP 5,000)' },
  { id: 'AU-003', timestamp: ts(0, 12, 15), actor: 'admin@cilcash.my', actorType: 'admin', action: 'UPDATE_USER', description: 'Updated KYC status for Siti Aminah to VERIFIED' },
  { id: 'AU-004', timestamp: ts(0, 11, 5), actor: 'SYSTEM', actorType: 'system', action: 'PROCESS_TOPUP', description: 'Processed Bank Transfer top-up TU-002 for Siti Aminah (RP 2,500)' },
  { id: 'AU-005', timestamp: ts(0, 10, 30), actor: 'SYSTEM', actorType: 'system', action: 'CHARGE_FEE', description: 'Charged transaction fee FEE-001 to Ahmad Razak (RP 25)' },
  { id: 'AU-006', timestamp: ts(1, 16, 45), actor: 'admin@cilcash.my', actorType: 'admin', action: 'APPROVE_WITHDRAWAL', description: 'Approved withdrawal WD-002 for Lim Wei Jun (RP 5,000)' },
  { id: 'AU-007', timestamp: ts(1, 14, 0), actor: 'SYSTEM', actorType: 'system', action: 'FAILED_TRANSACTION', description: 'Transaction TXN-020003 failed — insufficient balance for Raj Kumar' },
  { id: 'AU-008', timestamp: ts(1, 9, 50), actor: 'SYSTEM', actorType: 'system', action: 'PROCESS_TOPUP', description: 'Processed FPX top-up TU-003 for Lim Wei Jun (RP 10,000)' },
  { id: 'AU-009', timestamp: ts(2, 17, 0), actor: 'admin@cilcash.my', actorType: 'admin', action: 'DISABLE_USER', description: 'Disabled account for suspicious activity — user ID #4521' },
  { id: 'AU-010', timestamp: ts(2, 14, 20), actor: 'admin@cilcash.my', actorType: 'admin', action: 'EXPORT_REPORT', description: 'Exported monthly transaction report for March 2026' },
  { id: 'AU-011', timestamp: ts(2, 10, 15), actor: 'SYSTEM', actorType: 'system', action: 'PROCESS_TOPUP', description: 'Processed FPX top-up TU-005 for Nor Azizah (RP 1,800)' },
  { id: 'AU-012', timestamp: ts(3, 15, 30), actor: 'admin@cilcash.my', actorType: 'admin', action: 'UPDATE_CONFIG', description: 'Updated withdrawal fee from 1.0% to 1.5%' },
  { id: 'AU-013', timestamp: ts(3, 11, 0), actor: 'SYSTEM', actorType: 'system', action: 'PROCESS_TOPUP', description: 'Processed Card top-up TU-008 for Tan Jia Hui (RP 6,000)' },
  { id: 'AU-014', timestamp: ts(3, 10, 20), actor: 'SYSTEM', actorType: 'system', action: 'CHARGE_FEE', description: 'Charged service fee FEE-002 to Lim Wei Jun (RP 50)' },
  { id: 'AU-015', timestamp: ts(4, 14, 0), actor: 'admin@cilcash.my', actorType: 'admin', action: 'CREATE_USER', description: 'Created new admin account for ops@cilcash.my' },
  { id: 'AU-016', timestamp: ts(4, 11, 20), actor: 'SYSTEM', actorType: 'system', action: 'PROCESS_WITHDRAWAL', description: 'Processed bank withdrawal WD-006 for Chen Mei Ling (RP 4,500)' },
  { id: 'AU-017', timestamp: ts(5, 9, 0), actor: 'SYSTEM', actorType: 'system', action: 'DAILY_RECONCILIATION', description: 'Daily ledger reconciliation completed — balanced' },
  { id: 'AU-018', timestamp: ts(6, 16, 30), actor: 'admin@cilcash.my', actorType: 'admin', action: 'UPDATE_USER', description: 'Reset password for user Mohd Faris' },
  { id: 'AU-019', timestamp: ts(7, 10, 0), actor: 'SYSTEM', actorType: 'system', action: 'DAILY_RECONCILIATION', description: 'Daily ledger reconciliation completed — balanced' },
  { id: 'AU-020', timestamp: ts(7, 8, 30), actor: 'admin@cilcash.my', actorType: 'admin', action: 'APPROVE_KYC', description: 'Approved KYC for Wong Kah Yee — Tier 2' },
]

// ─── Format Helpers ─────────────────────────────────────────────
export function fmtCurrency(n: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n)
}

export function fmtNumber(n: number): string {
  return new Intl.NumberFormat('id-ID').format(n)
}

export function fmtDate(iso: string): string {
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(iso))
}

export function fmtDateTime(iso: string): string {
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date(iso))
}

export function fmtShortDate(iso: string): string {
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(new Date(iso))
}
