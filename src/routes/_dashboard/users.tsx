import { createFileRoute } from '@tanstack/react-router'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import KpiCard from '../../components/dashboard/KpiCard'
import { ClientOnly } from '../../components/ClientOnly'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { fmtNumber, fmtCurrency, fmtShortDate, fmtDateTime } from '../../data/mock'
import { getUserSummary, getUserGrowth, getTopSpenders, getTransactions } from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/users')({
  component: UsersPage,
})

function fmtTxAmount(amount: number): string {
  return `${fmtNumber(amount)} DU`
}

function UsersPage() {
  const summary     = useAsync(() => getUserSummary())
  const growth      = useAsync(() => getUserGrowth('30d'))
  const topSpenders = useAsync(() => getTopSpenders(20, '1y'))
  const recentTx    = useAsync(() => getTransactions({ page: 1, limit: 10 }))

  const txList = Array.isArray(recentTx.data?.payload) ? recentTx.data!.payload : []

  return (
    <div>
      {/* KPI Cards */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--3">
          <div className="rise-in">
            <KpiCard
              label="Total Users"
              value={summary.data ? fmtNumber(summary.data.total) : '—'}
              delta={0}
              icon="users"
              accent="teal"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '60ms' }}>
            <KpiCard
              label="New Users (30d)"
              value={summary.data ? fmtNumber(summary.data.new) : '—'}
              delta={0}
              icon="user-plus"
              accent="green"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '120ms' }}>
            <KpiCard
              label="Active Users"
              value={summary.data ? fmtNumber(summary.data.active) : '—'}
              delta={0}
              icon="activity"
              accent="amber"
            />
          </div>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '180ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">User Growth</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Last 30 days</span>
          </div>
          <div className="dash-card-body">
            <div className="chart-container">
              {growth.loading ? (
                <div className="chart-placeholder" />
              ) : (
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={growth.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6ec89a" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#6ec89a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip labelFormatter={(l: any) => fmtShortDate(String(l))} />
                      <Area type="monotone" dataKey="count" stroke="#6ec89a" strokeWidth={2} fill="url(#userGrad)" name="Users" />
                    </AreaChart>
                  </ResponsiveContainer>
                </ClientOnly>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Top Spenders */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '240ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Top Users by Spending</h2>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Total Spent</th>
                    <th>Transactions</th>
                    <th>Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {topSpenders.loading ? (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : (topSpenders.data ?? []).length === 0 ? (
                    <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : (topSpenders.data ?? []).map((u, i) => (
                    <tr key={u.user_id}>
                      <td className="cell-secondary">{i + 1}</td>
                      <td className="cell-mono">{u.user_id}</td>
                      <td className="cell-user">{u.name ?? '—'}</td>
                      <td className="cell-amount">{fmtCurrency(u.total_spent)}</td>
                      <td>{fmtNumber(u.transaction_count)}</td>
                      <td className="cell-secondary">{u.last_active ? fmtDateTime(u.last_active) : '—'}</td>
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
