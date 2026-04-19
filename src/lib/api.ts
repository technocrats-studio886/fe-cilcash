import { apiFetch } from './apiClient'

// ── Types ────────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  message: string
  payload: T
}

export interface PageMeta {
  current_page: number
  total_pages: number
  total_records: number
}

// Overview / KPIs
export interface KpiDeltas {
  revenue: number
  users: number
  transactions: number
  active_users: number
}

export interface DashboardKpisResponse {
  total_revenue: number
  total_users: number
  total_transactions: number
  active_users: number
  deltas: KpiDeltas
}

export interface RevenueTrendResponse {
  date: string
  amount: number
}

export interface CashFlowResponse {
  date: string
  inflow: number
  outflow: number
}

// Cash Flow
export interface CashFlowDeltas {
  inflow: number
  outflow: number
  net_flow: number
}

export interface CashFlowSummaryResponse {
  total_inflow: number
  total_outflow: number
  net_flow: number
  deltas: CashFlowDeltas
}

export interface FeesBreakdownResponse {
  type: string
  amount: number
  percentage: number
}

// Revenue
export interface RevenueSummaryResponse {
  total: number
  period: string
  delta: number
}

export interface RevenueByProductResponse {
  product: string
  amount: number
  percentage: number
}

export interface RevenueBySegmentResponse {
  segment: string
  amount: number
  percentage: number
}

// Users
export interface UserSummaryResponse {
  total: number
  new: number
  active: number
}

export interface UserGrowthResponse {
  date: string
  count: number
}

export interface TopSpenderResponse {
  user_id: string
  name: string | null
  total_spent: number
  transaction_count: number
  last_active: string | null
}

// Transactions
export interface TransactionItemDto {
  id: string
  user_id: string
  user_name: string | null
  amount: number
  currency: string
  status: string
  method: string | null
  timestamp: string
}

export interface TransactionListResponse {
  message: string
  payload: TransactionItemDto[]   // normalised — always a flat array
  meta: PageMeta
}

/** Shape the server actually returns for paginated endpoints */
interface _PaginatedApiResponse<T> {
  success: boolean
  message: string
  payload: {
    items: T[]
    meta: PageMeta
  }
}

const _defaultMeta: PageMeta = { current_page: 1, total_pages: 1, total_records: 0 }

function _normalisePaginated<T>(res: _PaginatedApiResponse<T>): { message: string; payload: T[]; meta: PageMeta } {
  const items = Array.isArray(res?.payload?.items) ? res.payload.items : []
  const meta  = res?.payload?.meta ?? _defaultMeta
  return { message: res?.message ?? '', payload: items, meta }
}

// Ledger
export interface  LedgerEntryDto {
  id: string
  date: string
  actor: string
  debit: number
  credit: number
  ref_id: string
  description: string
  type: string
  running_balance: number
}

export interface LedgerResponse {
  message: string
  payload: {
    entries: LedgerEntryDto[]
    meta: PageMeta
  }
}

// Audit Log
export interface AuditLogItemDto {
  id: string
  timestamp: string
  actor_id: string
  actor_name: string | null
  action: string
  description: string
}

export interface AuditLogListResponse {
  message: string
  payload: AuditLogItemDto[]
  meta: PageMeta
}

// ── Overview API ─────────────────────────────────────────────────────────────

export async function getKpis(range = '30d'): Promise<DashboardKpisResponse> {
  const res = await apiFetch<ApiResponse<DashboardKpisResponse>>(`/api/v1/overview/kpis?range=${range}`)
  return res.payload
}

export async function getRevenueTrend(range = '30d'): Promise<RevenueTrendResponse[]> {
  const res = await apiFetch<ApiResponse<RevenueTrendResponse[]>>(`/api/v1/overview/revenue-trend?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getOverviewCashFlow(range = '30d'): Promise<CashFlowResponse[]> {
  const res = await apiFetch<ApiResponse<CashFlowResponse[]>>(`/api/v1/overview/cash-flow?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

// ── Cash Flow API ─────────────────────────────────────────────────────────────

export async function getCashFlowSummary(range = '30d'): Promise<CashFlowSummaryResponse> {
  const res = await apiFetch<ApiResponse<CashFlowSummaryResponse>>(`/api/v1/cash-flow/summary?range=${range}`)
  return res.payload
}

export async function getFeesBreakdown(range = '30d'): Promise<FeesBreakdownResponse[]> {
  const res = await apiFetch<ApiResponse<FeesBreakdownResponse[]>>(`/api/v1/cash-flow/fees?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

// ── Revenue API ───────────────────────────────────────────────────────────────

export async function getRevenueSummary(range = '30d'): Promise<RevenueSummaryResponse> {
  const res = await apiFetch<ApiResponse<RevenueSummaryResponse>>(`/api/v1/revenue/summary?range=${range}`)
  return res.payload
}

export async function getRevenueByProduct(range = '30d'): Promise<RevenueByProductResponse[]> {
  const res = await apiFetch<ApiResponse<RevenueByProductResponse[]>>(`/api/v1/revenue/by-product?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getRevenueBySegment(range = '30d'): Promise<RevenueBySegmentResponse[]> {
  const res = await apiFetch<ApiResponse<RevenueBySegmentResponse[]>>(`/api/v1/revenue/by-segment?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

// ── Users API ─────────────────────────────────────────────────────────────────

export async function getUserSummary(): Promise<UserSummaryResponse> {
  const res = await apiFetch<ApiResponse<UserSummaryResponse>>('/api/v1/users/summary')
  return res.payload
}

export async function getUserGrowth(range = '30d'): Promise<UserGrowthResponse[]> {
  const res = await apiFetch<ApiResponse<UserGrowthResponse[]>>(`/api/v1/users/growth?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getTopSpenders(limit = 20, range = '30d'): Promise<TopSpenderResponse[]> {
  const q = new URLSearchParams({ limit: String(limit) })
  if (range) q.set('range', range)
  const res = await apiFetch<ApiResponse<TopSpenderResponse[]>>(`/api/v1/users/top-spenders?${q}`)
  return Array.isArray(res.payload) ? res.payload : []
}

// ── Transactions API ──────────────────────────────────────────────────────────

export async function getTransactions(params?: {
  page?: number
  limit?: number
  status?: string
  method?: string
  type?: string
  currency?: string
}): Promise<TransactionListResponse> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  if (params?.status) q.set('status', params.status)
  if (params?.method) q.set('method', params.method)
  if (params?.type) q.set('type', params.type)
  if (params?.currency) q.set('currency', params.currency)
  const res = await apiFetch<_PaginatedApiResponse<TransactionItemDto>>(`/api/v1/transactions?${q.toString()}`)
  return _normalisePaginated(res)
}

// ── Ledger API ────────────────────────────────────────────────────────────────

export async function getLedger(params?: {
  page?: number
  limit?: number
  user?: string
  type?: string
  currency?: string
  search?: string
}): Promise<LedgerResponse> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  if (params?.user) q.set('user', params.user)
  if (params?.type) q.set('type', params.type)
  if (params?.currency) q.set('currency', params.currency)
  if (params?.search) q.set('search', params.search)
  const res = await apiFetch<{ success: boolean; message: string; payload: { entries: LedgerEntryDto[]; meta: PageMeta } }>(`/api/v1/ledger?${q.toString()}`)
  return {
    message: res?.message ?? '',
    payload: {
      entries: Array.isArray(res?.payload?.entries) ? res.payload.entries : [],
      meta: res?.payload?.meta ?? _defaultMeta,
    },
  }
}

// ── DU Circulation API ────────────────────────────────────────────────────────

export interface CoinTypeInfo {
  id: number
  name: string
  symbol: string
  version: number
  era: 'CRISIS' | 'FUTURE'
  is_active: boolean
}

export interface DuSummaryResponse {
  total_circulation: number
  total_issued: number
  total_burned: number
  avg_user_balance: number
  deltas: { circulation: number; issued: number; burned: number }
}

export interface DuSupplyTrendPoint {
  date: string
  issued: number
  burned: number
  cumulative_circulating: number
}

export interface DuIssuedBurnedPoint {
  date: string
  issued: number
  burned: number
}

export interface DuByEraPoint {
  era: string
  coin_type_id: number
  coin_type_name: string
  version: number
  total_issued: number
  total_burned: number
  total_circulating: number
  holders: number
}

export interface DuRateInfo {
  coin_type_id: number
  coin_type_name: string
  era: string
  version: number
  package_id: number
  package_name: string
  amount_du: number
  price_idr: number
  rate_per_du: number
  currency: string
  is_active: boolean
}

interface _DuRatesCoinType {
  coin_type_id: number
  coin_type_name: string
  era: string
  version: number
  packages: Omit<DuRateInfo, 'coin_type_id' | 'coin_type_name' | 'era' | 'version'>[]
}

export interface DuTopHolderResponse {
  rank: number
  user_id: string
  username: string | null
  total_balance: number
}

export async function getCoinTypes(): Promise<CoinTypeInfo[]> {
  const res = await apiFetch<ApiResponse<CoinTypeInfo[]>>('/api/v1/du/coin-types')
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getDuSummary(range = '30d', coinTypeId?: number): Promise<DuSummaryResponse> {
  const q = new URLSearchParams({ range })
  if (coinTypeId) q.set('coin_type_id', String(coinTypeId))
  const res = await apiFetch<ApiResponse<DuSummaryResponse>>(`/api/v1/du/summary?${q}`)
  const p = res.payload
  return {
    total_circulation: p?.total_circulation ?? 0,
    total_issued: p?.total_issued ?? 0,
    total_burned: p?.total_burned ?? 0,
    avg_user_balance: p?.avg_user_balance ?? 0,
    deltas: p?.deltas ?? { circulation: 0, issued: 0, burned: 0 },
  }
}

export async function getDuSupplyTrend(range = '30d', coinTypeId?: number): Promise<DuSupplyTrendPoint[]> {
  const q = new URLSearchParams({ range })
  if (coinTypeId) q.set('coin_type_id', String(coinTypeId))
  const res = await apiFetch<ApiResponse<DuSupplyTrendPoint[]>>(`/api/v1/du/supply-trend?${q}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getDuIssuedBurned(range = '30d', coinTypeId?: number): Promise<DuIssuedBurnedPoint[]> {
  const q = new URLSearchParams({ range })
  if (coinTypeId) q.set('coin_type_id', String(coinTypeId))
  const res = await apiFetch<ApiResponse<DuIssuedBurnedPoint[]>>(`/api/v1/du/issued-burned?${q}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getDuByEra(coinTypeId?: number): Promise<DuByEraPoint[]> {
  const q = new URLSearchParams()
  if (coinTypeId) q.set('coin_type_id', String(coinTypeId))
  const res = await apiFetch<ApiResponse<DuByEraPoint[]>>(`/api/v1/du/by-era?${q}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getDuRates(): Promise<DuRateInfo[]> {
  const res = await apiFetch<ApiResponse<_DuRatesCoinType[]>>('/api/v1/du/rates')
  if (!Array.isArray(res.payload)) return []
  return res.payload.flatMap(ct =>
    (ct.packages ?? []).map(pkg => ({
      coin_type_id: ct.coin_type_id,
      coin_type_name: ct.coin_type_name,
      era: ct.era,
      version: ct.version,
      ...pkg,
    }))
  )
}

export async function getDuTopHolders(limit = 20, coinTypeId?: number): Promise<DuTopHolderResponse[]> {
  const q = new URLSearchParams({ limit: String(limit) })
  if (coinTypeId) q.set('coin_type_id', String(coinTypeId))
  const res = await apiFetch<ApiResponse<DuTopHolderResponse[]>>(`/api/v1/du/top-holders?${q}`)
  return Array.isArray(res.payload) ? res.payload : []
}

// ── Revenue v2 API (IDR + DU separated) ──────────────────────────────────────

export interface RevenueSummaryV2Response {
  idr_total: number
  du_total: number
  idr_delta: number
  du_delta: number
  growth: number
}

export interface RevenueTrendV2Point {
  date: string
  idr_fee: number
  du_fee: number
}

export interface RevenueFeeTypeResponse {
  fee_type: string
  amount: number
  currency: 'IDR' | 'DU'
  percentage: number
}

export async function getRevenueSummaryV2(range = '30d'): Promise<RevenueSummaryV2Response> {
  const res = await apiFetch<ApiResponse<RevenueSummaryV2Response>>(`/api/v1/revenue/summary-v2?range=${range}`)
  return res.payload
}

export async function getRevenueTrendV2(range = '30d'): Promise<RevenueTrendV2Point[]> {
  const res = await apiFetch<ApiResponse<RevenueTrendV2Point[]>>(`/api/v1/revenue/trend-v2?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getRevenueFeeTypes(range = '30d'): Promise<RevenueFeeTypeResponse[]> {
  const res = await apiFetch<ApiResponse<RevenueFeeTypeResponse[]>>(`/api/v1/revenue/fee-types?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

// ── Cash Flow v2 API (Top-up + Direct Payment) ────────────────────────────────

export interface CashFlowSummaryV2Response {
  topup_inflow: number
  direct_inflow: number
  total_inflow: number
  deltas: { topup: number; direct: number; total: number }
}

export interface CashFlowTrendV2Point {
  date: string
  topup: number
  direct: number
}

export interface TopupByMethodResponse {
  method: string
  amount: number
  percentage: number
}

export interface DirectPaymentByClientResponse {
  client_name: string
  amount: number
  percentage: number
}

export interface TopupItemResponse {
  id: string
  user_id: string
  user_name: string | null
  amount_idr: number
  du_amount: number
  method: string | null
  status: string
  provider: string
  timestamp: string
}

export interface DirectPaymentItemResponse {
  id: string
  client_name: string
  ref_id: string
  customer_name: string | null
  amount_idr: number
  method: string | null
  status: string
  timestamp: string
}

export async function getCashFlowSummaryV2(range = '30d'): Promise<CashFlowSummaryV2Response> {
  const res = await apiFetch<ApiResponse<CashFlowSummaryV2Response>>(`/api/v1/cash-flow/summary-v2?range=${range}`)
  return res.payload
}

export async function getCashFlowTrendV2(range = '30d'): Promise<CashFlowTrendV2Point[]> {
  const res = await apiFetch<ApiResponse<CashFlowTrendV2Point[]>>(`/api/v1/cash-flow/trend-v2?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getTopupByMethod(range = '30d'): Promise<TopupByMethodResponse[]> {
  const res = await apiFetch<ApiResponse<TopupByMethodResponse[]>>(`/api/v1/cash-flow/topup-by-method?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getDirectPaymentByClient(range = '30d'): Promise<DirectPaymentByClientResponse[]> {
  const res = await apiFetch<ApiResponse<DirectPaymentByClientResponse[]>>(`/api/v1/cash-flow/direct-by-client?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getTopups(params?: { page?: number; limit?: number; status?: string }): Promise<{ payload: TopupItemResponse[]; meta: PageMeta }> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  if (params?.status) q.set('status', params.status)
  const res = await apiFetch<_PaginatedApiResponse<TopupItemResponse>>(`/api/v1/cash-flow/topups?${q}`)
  return _normalisePaginated(res)
}

export async function getDirectPayments(params?: { page?: number; limit?: number; status?: string }): Promise<{ payload: DirectPaymentItemResponse[]; meta: PageMeta }> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  if (params?.status) q.set('status', params.status)
  const res = await apiFetch<_PaginatedApiResponse<DirectPaymentItemResponse>>(`/api/v1/cash-flow/direct-payments?${q}`)
  return _normalisePaginated(res)
}

// ── Affiliate API ─────────────────────────────────────────────────────────────

export interface AffiliateSummaryResponse {
  total_affiliators: number
  commission_pending_du: number
  commission_claimed_du: number
  total_referrals: number
}

export interface CommissionIssuedPoint {
  date: string
  amount_du: number
}

export interface TopAffiliatorResponse {
  affiliate_id: number
  user_id: string
  name: string | null
  code: string
  commission_earned_du: number
}

export interface AffiliatorItemResponse {
  affiliate_id: number
  user_id: string
  name: string | null
  code: string
  referral_count: number
  current_percentage: number
  pending_du: number
  claimed_du: number
  is_active: boolean
  last_active: string | null
}

export interface CommissionClaimItemResponse {
  claim_id: number
  affiliate_id: number
  affiliator_name: string | null
  amount_du: number
  status: 'REQUESTED' | 'APPROVED' | 'REJECTED'
  created_at: string
}

export async function getAffiliateSummary(range = '30d'): Promise<AffiliateSummaryResponse> {
  const res = await apiFetch<ApiResponse<AffiliateSummaryResponse>>(`/api/v1/affiliate/summary?range=${range}`)
  return res.payload
}

export async function getCommissionIssued(range = '30d'): Promise<CommissionIssuedPoint[]> {
  const res = await apiFetch<ApiResponse<CommissionIssuedPoint[]>>(`/api/v1/affiliate/commission-issued?range=${range}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getTopAffiliators(limit = 10): Promise<TopAffiliatorResponse[]> {
  const res = await apiFetch<ApiResponse<TopAffiliatorResponse[]>>(`/api/v1/affiliate/top-affiliators?limit=${limit}`)
  return Array.isArray(res.payload) ? res.payload : []
}

export async function getAffiliators(params?: { page?: number; limit?: number }): Promise<{ payload: AffiliatorItemResponse[]; meta: PageMeta }> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  const res = await apiFetch<_PaginatedApiResponse<AffiliatorItemResponse>>(`/api/v1/affiliate/affiliators?${q}`)
  return _normalisePaginated(res)
}

export async function getCommissionClaims(params?: { page?: number; limit?: number; status?: string }): Promise<{ payload: CommissionClaimItemResponse[]; meta: PageMeta }> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  if (params?.status) q.set('status', params.status)
  const res = await apiFetch<_PaginatedApiResponse<CommissionClaimItemResponse>>(`/api/v1/affiliate/claims?${q}`)
  return _normalisePaginated(res)
}

// ── Audit Log API ─────────────────────────────────────────────────────────────

export async function getAuditLogs(params?: {
  page?: number
  limit?: number
  actor?: string
  action?: string
}): Promise<AuditLogListResponse> {
  const q = new URLSearchParams()
  if (params?.page) q.set('page', String(params.page))
  if (params?.limit) q.set('limit', String(params.limit))
  if (params?.actor) q.set('actor', params.actor)
  if (params?.action) q.set('action', params.action)
  const res = await apiFetch<{ success: boolean; message: string; payload: { logs: AuditLogItemDto[]; meta: PageMeta } }>(`/api/v1/audit-log?${q.toString()}`)
  return {
    message: res?.message ?? '',
    payload: Array.isArray(res?.payload?.logs) ? res.payload.logs : [],
    meta: res?.payload?.meta ?? _defaultMeta,
  }
}
