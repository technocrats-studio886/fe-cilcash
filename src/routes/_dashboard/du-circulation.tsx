import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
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
import { fmtNumber, fmtShortDate } from '../../data/mock'
import {
  getCoinTypes,
  getDuSummary,
  getDuSupplyTrend,
  getDuIssuedBurned,
  getDuByEra,
  getDuRates,
  getDuTopHolders,
  type CoinTypeInfo,
} from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/du-circulation')({
  component: DuCirculationPage,
})

const ERA_COLORS: Record<string, string> = {
  'CRISIS v1': '#4fb8b2',
  'CRISIS v2': '#328f97',
  'CRISIS v3': '#1d5f65',
  'FUTURE v1': '#6ec89a',
  'FUTURE v2': '#4a9e72',
  'FUTURE v3': '#2f6a4a',
}

function coinTypeLabel(ct: CoinTypeInfo) {
  return `${ct.era} v${ct.version}`
}

function fmtDu(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M DU`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k DU`
  return `${fmtNumber(n)} DU`
}

function fmtIdr(n: number): string {
  return `Rp ${fmtNumber(n)}`
}

export default function DuCirculationPage() {
  const [selectedCoinTypeId, setSelectedCoinTypeId] = useState<number | undefined>(undefined)

  const coinTypes = useAsync(() => getCoinTypes())
  const summary = useAsync(() => getDuSummary('30d', selectedCoinTypeId), [selectedCoinTypeId])
  const supplyTrend = useAsync(() => getDuSupplyTrend('30d', selectedCoinTypeId), [selectedCoinTypeId])
  const issuedBurned = useAsync(() => getDuIssuedBurned('30d', selectedCoinTypeId), [selectedCoinTypeId])
  const byEra = useAsync(() => getDuByEra(selectedCoinTypeId), [selectedCoinTypeId])
  const rates = useAsync(() => getDuRates())
  const topHolders = useAsync(() => getDuTopHolders(20, selectedCoinTypeId), [selectedCoinTypeId])

  const activeCoinTypes = (coinTypes.data ?? []).filter(ct => ct.is_active)

  return (
    <div>
      {/* Coin Type Selector */}
      <div className="dash-section">
        <div className="coin-type-selector">
          <button
            className={`coin-type-tab${selectedCoinTypeId === undefined ? ' coin-type-tab--active' : ''}`}
            onClick={() => setSelectedCoinTypeId(undefined)}
          >
            All
          </button>
          {activeCoinTypes.map(ct => (
            <button
              key={ct.id}
              className={`coin-type-tab${selectedCoinTypeId === ct.id ? ' coin-type-tab--active' : ''}`}
              onClick={() => setSelectedCoinTypeId(ct.id)}
            >
              {coinTypeLabel(ct)}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--kpi">
          <div className="rise-in">
            <KpiCard
              label="DU in Circulation"
              value={summary.data ? fmtDu(summary.data.total_circulation) : '—'}
              delta={summary.data?.deltas?.circulation ?? 0}
              icon="coins"
              accent="teal"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '60ms' }}>
            <KpiCard
              label="DU Issued (30d)"
              value={summary.data ? fmtDu(summary.data.total_issued) : '—'}
              delta={summary.data?.deltas?.issued ?? 0}
              icon="arrow-up-circle"
              accent="green"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '120ms' }}>
            <KpiCard
              label="DU Burned (30d)"
              value={summary.data ? fmtDu(summary.data.total_burned) : '—'}
              delta={summary.data?.deltas?.burned ?? 0}
              icon="flame"
              accent="red"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '180ms' }}>
            <KpiCard
              label="Avg User Balance"
              value={summary.data ? fmtDu(summary.data.avg_user_balance) : '—'}
              delta={0}
              icon="wallet"
              accent="amber"
            />
          </div>
        </div>
      </div>

      {/* DU Supply Over Time */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '200ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">DU Supply Over Time</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Last 30 days</span>
          </div>
          <div className="dash-card-body">
            {supplyTrend.error ? (
              <div className="chart-empty">Error: {supplyTrend.error}</div>
            ) : supplyTrend.loading ? (
              <div className="chart-container"><div className="chart-placeholder" /></div>
            ) : (supplyTrend.data ?? []).length === 0 ? (
              <div className="chart-empty">No data</div>
            ) : (
              <div className="chart-container">
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={supplyTrend.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="grad-circulating" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4fb8b2" stopOpacity={0.25} />
                          <stop offset="100%" stopColor="#4fb8b2" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="grad-issued" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6ec89a" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#6ec89a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                      <YAxis tickFormatter={(v: number) => fmtDu(v)} tick={{ fontSize: 11 }} width={70} />
                      <Tooltip formatter={(v: any) => fmtDu(Number(v))} labelFormatter={(l: any) => fmtShortDate(String(l))} />
                      <Legend />
                      <Area type="monotone" dataKey="cumulative_circulating" name="Circulating" stroke="#4fb8b2" strokeWidth={2} fill="url(#grad-circulating)" />
                      <Area type="monotone" dataKey="issued" name="Issued" stroke="#6ec89a" strokeWidth={2} fill="url(#grad-issued)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </ClientOnly>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Issued vs Burned + By Era */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--2">
          {/* DU Issued vs Burned */}
          <div className="dash-card rise-in" style={{ animationDelay: '260ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">DU Issued vs Burned</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Daily — last 30d</span>
            </div>
            <div className="dash-card-body">
              {issuedBurned.error ? (
                <div className="chart-empty">Error: {issuedBurned.error}</div>
              ) : issuedBurned.loading ? (
                <div className="chart-container"><div className="chart-placeholder" /></div>
              ) : (issuedBurned.data ?? []).length === 0 ? (
                <div className="chart-empty">No data</div>
              ) : (
                <div className="chart-container">
                  <ClientOnly fallback={<div className="chart-placeholder" />}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={issuedBurned.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                        <YAxis tickFormatter={(v: number) => fmtDu(v)} tick={{ fontSize: 11 }} width={70} />
                        <Tooltip formatter={(v: any) => fmtDu(Number(v))} labelFormatter={(l: any) => fmtShortDate(String(l))} />
                        <Legend />
                        <Bar dataKey="issued" name="Issued" fill="#4fb8b2" radius={[3, 3, 0, 0]} />
                        <Bar dataKey="burned" name="Burned" fill="#94a3b8" radius={[3, 3, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ClientOnly>
                </div>
              )}
            </div>
          </div>

          {/* DU by Era/Version */}
          <div className="dash-card rise-in" style={{ animationDelay: '320ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">DU by Era / Version</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Current circulation</span>
            </div>
            <div className="dash-card-body">
              {byEra.error ? (
                <div className="chart-empty">Error: {byEra.error}</div>
              ) : byEra.loading ? (
                <div className="chart-container"><div className="chart-placeholder" /></div>
              ) : (byEra.data ?? []).length === 0 ? (
                <div className="chart-empty">No data</div>
              ) : (
                <div className="chart-container">
                  <ClientOnly fallback={<div className="chart-placeholder" />}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={byEra.data ?? []}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={3}
                          dataKey="total_circulating"
                          nameKey="era"
                          stroke="none"
                        >
                          {(byEra.data ?? []).map((entry, i) => (
                            <Cell key={i} fill={ERA_COLORS[entry.era] ?? Object.values(ERA_COLORS)[i % 6]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v: any) => fmtDu(Number(v))} />
                        <Legend verticalAlign="bottom" iconType="circle" iconSize={8} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ClientOnly>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Rate Info Bar */}
      {(rates.data ?? []).length > 0 && (
        <div className="dash-section">
          <div className="dash-card rise-in" style={{ animationDelay: '360ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Rate per TopupPackage</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>Aktif saat ini · read-only</span>
            </div>
            <div className="dash-card-body dash-card-body--flush">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Package</th>
                    <th style={{ textAlign: 'right' }}>DU Amount</th>
                    <th style={{ textAlign: 'right' }}>Price (IDR)</th>
                    <th style={{ textAlign: 'right' }}>Rate / DU</th>
                  </tr>
                </thead>
                <tbody>
                  {(rates.data ?? []).map((r, i) => (
                    <tr key={i}>
                      <td className="cell-user">{r.package_name}</td>
                      <td style={{ textAlign: 'right' }}>{fmtNumber(r.amount_du)} DU</td>
                      <td style={{ textAlign: 'right' }}>{fmtIdr(r.price_idr)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <span style={{ color: 'var(--c-accent-text)', fontWeight: 600 }}>
                          {fmtIdr(r.rate_per_du)} / DU
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Top DU Holders */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '400ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Top DU Holders</h2>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User ID</th>
                    <th>Username</th>
                    <th style={{ textAlign: 'right' }}>DU Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {topHolders.loading ? (
                    <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : topHolders.error ? (
                    <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Error: {topHolders.error}</td></tr>
                  ) : (topHolders.data ?? []).length === 0 ? (
                    <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : (topHolders.data ?? []).map((h) => (
                    <tr key={h.user_id}>
                      <td className="cell-secondary" style={{ fontWeight: 600 }}>#{h.rank}</td>
                      <td className="cell-mono">{h.user_id}</td>
                      <td className="cell-user">{h.username ?? '—'}</td>
                      <td style={{ textAlign: 'right' }} className="cell-amount">{fmtDu(h.total_balance)}</td>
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
