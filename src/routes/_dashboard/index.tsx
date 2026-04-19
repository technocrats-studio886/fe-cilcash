import { createFileRoute } from '@tanstack/react-router'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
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
import { getKpis, getRevenueTrend, getOverviewCashFlow, getTransactions } from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/')({
  component: OverviewPage,
})

function OverviewPage() {
  const kpis = useAsync(() => getKpis('30d'))
  const revenueTrend = useAsync(() => getRevenueTrend('30d'))
  const cashFlow = useAsync(() => getOverviewCashFlow('30d'))
  const transactions = useAsync(() => getTransactions({ page: 1, limit: 10 }))

  return (
    <div>
      {/* KPI Cards */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--kpi">
          <div className="rise-in">
            <KpiCard
              label="Total Revenue"
              value={kpis.data ? `RP ${fmtNumber(kpis.data.total_revenue)}` : '—'}
              delta={kpis.data?.deltas.revenue ?? 0}
              icon="banknote"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '60ms' }}>
            <KpiCard
              label="Total Users"
              value={kpis.data ? fmtNumber(kpis.data.total_users) : '—'}
              delta={kpis.data?.deltas.users ?? 0}
              icon="users"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '120ms' }}>
            <KpiCard
              label="Total Transactions"
              value={kpis.data ? fmtNumber(kpis.data.total_transactions) : '—'}
              delta={kpis.data?.deltas.transactions ?? 0}
              icon="arrow-left-right"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '180ms' }}>
            <KpiCard
              label="Active Users"
              value={kpis.data ? fmtNumber(kpis.data.active_users) : '—'}
              delta={kpis.data?.deltas.active_users ?? 0}
              icon="activity"
            />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--2">
          {/* Revenue Trend */}
          <div className="dash-card rise-in" style={{ animationDelay: '200ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Revenue Trend</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Last 30 days</span>
            </div>
            <div className="dash-card-body">
              <div className="chart-container">
                {revenueTrend.loading ? (
                  <div className="chart-placeholder" />
                ) : (
                  <ClientOnly fallback={<div className="chart-placeholder" />}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueTrend.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#4fb8b2" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#4fb8b2" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                        <YAxis tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                        <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} labelFormatter={(l: any) => fmtShortDate(String(l))} />
                        <Area type="monotone" dataKey="amount" stroke="#4fb8b2" strokeWidth={2} fill="url(#revGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ClientOnly>
                )}
              </div>
            </div>
          </div>

          {/* Cash Flow */}
          <div className="dash-card rise-in" style={{ animationDelay: '260ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Cash Flow</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Inflow vs Outflow</span>
            </div>
            <div className="dash-card-body">
              <div className="chart-container">
                {cashFlow.loading ? (
                  <div className="chart-placeholder" />
                ) : (
                  <ClientOnly fallback={<div className="chart-placeholder" />}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cashFlow.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                        <YAxis tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                        <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} labelFormatter={(l: any) => fmtShortDate(String(l))} />
                        <Legend />
                        <Line type="monotone" dataKey="inflow" stroke="#4fb8b2" strokeWidth={2} dot={false} name="Inflow" />
                        <Line type="monotone" dataKey="outflow" stroke="#f87171" strokeWidth={2} dot={false} name="Outflow" />
                      </LineChart>
                    </ResponsiveContainer>
                  </ClientOnly>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '320ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Recent Transactions</h2>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User</th>
                    <th>Amount</th>
                    <th>Currency</th>
                    <th>Status</th>
                    <th>Method</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(transactions.data?.payload ?? []).map((tx) => (
                    <tr key={tx.id}>
                      <td className="cell-mono">{tx.id}</td>
                      <td className="cell-user">{tx.user_name ?? tx.user_id}</td>
                      <td className="cell-amount">{fmtCurrency(tx.amount)}</td>
                      <td>
                        <span className={`status-badge ${tx.currency === 'IDR' ? 'badge--success' : 'badge--pending'}`}>
                          {tx.currency}
                        </span>
                      </td>
                      <td><StatusBadge status={tx.status} /></td>
                      <td className="cell-secondary">{tx.method ?? '—'}</td>
                      <td className="cell-secondary">{fmtDateTime(tx.timestamp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
