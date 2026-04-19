import { createFileRoute } from '@tanstack/react-router'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import KpiCard from '../../components/dashboard/KpiCard'
import { ClientOnly } from '../../components/ClientOnly'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { fmtCurrency, fmtNumber, fmtShortDate, fmtDateTime } from '../../data/mock'
import {
  getCashFlowSummaryV2,
  getCashFlowSummary,
  getCashFlowTrendV2,
  getTopupByMethod,
  getDirectPaymentByClient,
  getTransactions,
  getDirectPayments,
  getFeesBreakdown,
  type DirectPaymentItemResponse,
} from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/cash-flow')({
  component: CashFlowPage,
})

const DONUT_COLORS = ['#1fd8ca', '#1de890', '#f0b429', '#8b5cf6', '#ff4d72', '#17b3a8']

function CashFlowPage() {
  const summaryV2   = useAsync(() => getCashFlowSummaryV2('30d'))
  const summaryV1   = useAsync(() => getCashFlowSummary('30d'))
  const trend       = useAsync(() => getCashFlowTrendV2('30d'))
  const byMethod    = useAsync(() => getTopupByMethod('30d'))
  const byClient    = useAsync(() => getDirectPaymentByClient('30d'))
  const topups      = useAsync(() => getTransactions({ limit: 20, method: 'TOPUP' }))
  const charges     = useAsync(() => getTransactions({ limit: 20, method: 'CHARGE' }))
  const directs     = useAsync(() => getDirectPayments({ limit: 20 }))
  const fees        = useAsync(() => getFeesBreakdown('30d'))

  const topupList  = Array.isArray(topups.data?.payload)  ? topups.data!.payload  : []
  const chargeList = Array.isArray(charges.data?.payload) ? charges.data!.payload : []
  const directList = Array.isArray(directs.data?.payload) ? directs.data!.payload : []

  return (
    <div>
      {/* ── KPI Cards ─────────────────────────────────────────── */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--kpi">
          <div className="rise-in">
            <KpiCard
              label="Inflow — Top-up"
              value={summaryV2.data ? fmtCurrency(summaryV2.data.topup_inflow) : '—'}
              delta={summaryV2.data?.deltas?.topup ?? 0}
              icon="dollar-sign"
              accent="green"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '55ms' }}>
            <KpiCard
              label="Inflow — Direct Payment"
              value={summaryV2.data ? fmtCurrency(summaryV2.data.direct_inflow) : '—'}
              delta={summaryV2.data?.deltas?.direct ?? 0}
              icon="banknote"
              accent="teal"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '110ms' }}>
            <KpiCard
              label="Total Inflow"
              value={summaryV2.data ? fmtCurrency(summaryV2.data.total_inflow) : '—'}
              delta={summaryV2.data?.deltas?.total ?? 0}
              icon="arrow-up-circle"
              accent="teal"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '165ms' }}>
            <KpiCard
              label="Total Outflow"
              value={summaryV1.data ? fmtCurrency(summaryV1.data.total_outflow) : '—'}
              delta={summaryV1.data?.deltas?.outflow ?? 0}
              icon="arrow-left-right"
              accent="red"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '220ms' }}>
            <KpiCard
              label="Net Flow"
              value={summaryV1.data ? fmtCurrency(summaryV1.data.net_flow) : '—'}
              delta={summaryV1.data?.deltas?.net_flow ?? 0}
              icon="activity"
              accent="amber"
            />
          </div>
        </div>
      </div>

      {/* ── Stacked Bar: Topup + Direct ───────────────────────── */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '200ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">IDR Inflow — Top-up vs Direct Payment</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Last 30 days · stacked</span>
          </div>
          <div className="dash-card-body">
            <div className="chart-container">
              {trend.loading ? (
                <div className="chart-placeholder" />
              ) : (
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trend.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                      <YAxis tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} labelFormatter={(l: any) => fmtShortDate(String(l))} />
                      <Legend />
                      <Bar dataKey="topup"  name="Top-up"         fill="#1de890" stackId="inflow" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="direct" name="Direct Payment" fill="#1fd8ca" stackId="inflow" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ClientOnly>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Donut Charts ──────────────────────────────────────── */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--2">
          {/* Top-up by Method */}
          <div className="dash-card rise-in" style={{ animationDelay: '260ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Top-up by Method</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Last 30 days</span>
            </div>
            <div className="dash-card-body">
              <div className="chart-container" style={{ height: 240 }}>
                {byMethod.loading ? (
                  <div className="chart-placeholder" />
                ) : (
                  <ClientOnly fallback={<div className="chart-placeholder" />}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={byMethod.data ?? []}
                          cx="50%" cy="50%"
                          innerRadius={55} outerRadius={88}
                          paddingAngle={3}
                          dataKey="amount"
                          nameKey="method"
                          stroke="none"
                        >
                          {(byMethod.data ?? []).map((_, i) => (
                            <Cell key={i} fill={DONUT_COLORS[i % DONUT_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} />
                        <Legend verticalAlign="bottom" iconType="circle" iconSize={8} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ClientOnly>
                )}
              </div>
            </div>
          </div>

          {/* Direct Payment by Client */}
          <div className="dash-card rise-in" style={{ animationDelay: '320ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Direct Payment by Client</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Last 30 days</span>
            </div>
            <div className="dash-card-body">
              <div className="chart-container" style={{ height: 240 }}>
                {byClient.loading ? (
                  <div className="chart-placeholder" />
                ) : (
                  <ClientOnly fallback={<div className="chart-placeholder" />}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={byClient.data ?? []}
                          cx="50%" cy="50%"
                          innerRadius={55} outerRadius={88}
                          paddingAngle={3}
                          dataKey="amount"
                          nameKey="client_name"
                          stroke="none"
                        >
                          {(byClient.data ?? []).map((_, i) => (
                            <Cell key={i} fill={DONUT_COLORS[i % DONUT_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} />
                        <Legend verticalAlign="bottom" iconType="circle" iconSize={8} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ClientOnly>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Top-up Transactions Table ──────────────────────────── */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '360ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Top-up Transactions</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
              {topups.data?.meta ? `${topups.data.meta.total_records.toLocaleString()} records` : '—'}
            </span>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {topups.loading ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : topupList.length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : topupList.map((tx) => (
                    <tr key={tx.id}>
                      <td className="cell-mono">{tx.id}</td>
                      <td className="cell-user">{tx.user_name ?? tx.user_id}</td>
                      <td className="cell-amount cell-credit" style={{ textAlign: 'right' }}>{fmtNumber(tx.amount)} DU</td>
                      <td><StatusBadge status={tx.status} /></td>
                      <td className="cell-secondary">{fmtDateTime(tx.timestamp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ── Charge / Outflow Table ──────────────────────────────── */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '400ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Charges / Outflow</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
              {charges.data?.meta ? `${charges.data.meta.total_records.toLocaleString()} records` : '—'}
            </span>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {charges.loading ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : chargeList.length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : chargeList.map((tx) => (
                    <tr key={tx.id}>
                      <td className="cell-mono">{tx.id}</td>
                      <td className="cell-user">{tx.user_name ?? tx.user_id}</td>
                      <td className="cell-amount cell-debit" style={{ textAlign: 'right' }}>{fmtNumber(tx.amount)} DU</td>
                      <td><StatusBadge status={tx.status} /></td>
                      <td className="cell-secondary">{fmtDateTime(tx.timestamp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ── Direct Payment Table ──────────────────────────────── */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '440ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Direct Payments</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
              {directs.data?.meta ? `${directs.data.meta.total_records.toLocaleString()} records` : '—'}
            </span>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Ref ID</th>
                    <th>Customer</th>
                    <th style={{ textAlign: 'right' }}>Amount (IDR)</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {directs.loading ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : directList.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : directList.map((d: DirectPaymentItemResponse) => (
                    <tr key={d.id}>
                      <td className="cell-user">{d.client_name}</td>
                      <td className="cell-mono">{d.ref_id}</td>
                      <td className="cell-secondary">{d.customer_name ?? '—'}</td>
                      <td className="cell-amount cell-credit" style={{ textAlign: 'right' }}>{fmtCurrency(d.amount_idr)}</td>
                      <td className="cell-secondary">{d.method ?? '—'}</td>
                      <td><StatusBadge status={d.status} /></td>
                      <td className="cell-secondary">{fmtDateTime(d.timestamp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ── Fee Breakdown ─────────────────────────────────────── */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '440ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Fee Breakdown</h2>
          </div>
          <div className="dash-card-body">
            {fees.loading
              ? <p style={{ color: 'var(--c-text-muted)', fontSize: '0.875rem' }}>Loading…</p>
              : (fees.data ?? []).map((fee) => (
                  <div className="fee-item" key={fee.type}>
                    <div className="fee-item-left">
                      <span className="fee-item-label">{fee.type}</span>
                      <div className="fee-item-bar-wrap">
                        <div className="fee-item-bar" style={{ width: `${fee.percentage}%` }} />
                      </div>
                    </div>
                    <div className="fee-item-right">
                      <div className="fee-item-amount">{fmtCurrency(fee.amount)}</div>
                      <div className="fee-item-pct">{fee.percentage.toFixed(1)}%</div>
                    </div>
                  </div>
                ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}
