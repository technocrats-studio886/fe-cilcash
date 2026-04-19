import { createFileRoute } from '@tanstack/react-router'
import {
  ResponsiveContainer,
  LineChart,
  Line,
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
import { fmtCurrency, fmtNumber, fmtShortDate } from '../../data/mock'
import {
  getRevenueSummaryV2,
  getRevenueTrendV2,
  getRevenueFeeTypes,
  getRevenueBySegment,
  type RevenueFeeTypeResponse,
  type RevenueBySegmentResponse,
} from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/revenue')({
  component: RevenuePage,
})

const COLORS = ['#4fb8b2', '#6ec89a', '#f6b93b', '#e55039', '#8e44ad', '#2980b9', '#27ae60']

function fmtDu(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M DU`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k DU`
  return `${fmtNumber(n)} DU`
}

function RevenuePage() {
  const summary = useAsync(() => getRevenueSummaryV2('30d'))
  const trend = useAsync(() => getRevenueTrendV2('30d'))
  const feeTypes = useAsync(() => getRevenueFeeTypes('30d'))
  const bySegment = useAsync(() => getRevenueBySegment('30d'))

  return (
    <div>
      {/* KPI Cards — IDR & DU terpisah */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--3">
          <div className="rise-in">
            <KpiCard
              label="Revenue (IDR)"
              value={summary.data ? fmtCurrency(summary.data.idr_total) : '—'}
              delta={summary.data?.idr_delta ?? 0}
              icon="banknote"
              accent="teal"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '60ms' }}>
            <KpiCard
              label="Revenue (DU)"
              value={summary.data ? fmtDu(summary.data.du_total) : '—'}
              delta={summary.data?.du_delta ?? 0}
              icon="coins"
              accent="amber"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '120ms' }}>
            <KpiCard
              label="Growth (30d)"
              value={summary.data ? `${summary.data.growth >= 0 ? '+' : ''}${summary.data.growth.toFixed(1)}%` : '—'}
              delta={summary.data?.growth ?? 0}
              icon="trending-up"
              accent="green"
            />
          </div>
        </div>
      </div>

      {/* Revenue Trend — 2 lines: IDR fee + DU fee */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '180ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Revenue Trend</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>IDR fee vs DU fee · last 30 days</span>
          </div>
          <div className="dash-card-body">
            <div className="chart-container">
              <ClientOnly fallback={<div className="chart-placeholder" />}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trend.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="idr" tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="du" orientation="right" tickFormatter={(v: number) => fmtDu(v)} tick={{ fontSize: 11 }} width={70} />
                    <Tooltip
                      formatter={(v: any, name: string) =>
                        name === 'IDR Fee' ? fmtCurrency(Number(v)) : fmtDu(Number(v))
                      }
                      labelFormatter={(l: any) => fmtShortDate(String(l))}
                    />
                    <Legend />
                    <Line yAxisId="idr" type="monotone" dataKey="idr_fee" stroke="#4fb8b2" strokeWidth={2} dot={false} name="IDR Fee" />
                    <Line yAxisId="du" type="monotone" dataKey="du_fee" stroke="#f59e0b" strokeWidth={2} dot={false} name="DU Fee" strokeDasharray="5 3" />
                  </LineChart>
                </ResponsiveContainer>
              </ClientOnly>
            </div>
          </div>
        </div>
      </div>

      {/* Fee Type + Segment Charts */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--2">
          <div className="dash-card rise-in" style={{ animationDelay: '260ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Revenue by Fee Type</h2>
            </div>
            <div className="dash-card-body">
              <div className="chart-container" style={{ height: 260 }}>
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={feeTypes.data ?? []}
                      layout="vertical"
                      margin={{ top: 5, right: 20, left: 110, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                      <YAxis type="category" dataKey="fee_type" tick={{ fontSize: 11 }} width={110} />
                      <Tooltip
                        formatter={(v: any, _name: string, entry: any) =>
                          entry.payload?.currency === 'DU' ? fmtDu(Number(v)) : fmtCurrency(Number(v))
                        }
                      />
                      <Bar dataKey="amount" radius={[0, 4, 4, 0]} name="Amount">
                        {(feeTypes.data ?? []).map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </ClientOnly>
              </div>
            </div>
          </div>

          <div className="dash-card rise-in" style={{ animationDelay: '320ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Revenue by Segment</h2>
            </div>
            <div className="dash-card-body">
              <div className="chart-container" style={{ height: 260 }}>
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={bySegment.data ?? []}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={95}
                        paddingAngle={3}
                        dataKey="amount"
                        nameKey="segment"
                        stroke="none"
                      >
                        {(bySegment.data ?? []).map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} />
                      <Legend verticalAlign="bottom" iconType="circle" iconSize={8} />
                    </PieChart>
                  </ResponsiveContainer>
                </ClientOnly>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Tables */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--2">
          <div className="dash-card rise-in" style={{ animationDelay: '380ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Fee Type Breakdown</h2>
            </div>
            <div className="dash-card-body dash-table-wrap" style={{ padding: 0 }}>
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Fee Type</th>
                    <th>Currency</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                    <th style={{ textAlign: 'right' }}>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {feeTypes.loading ? (
                    <tr><td colSpan={4} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : (feeTypes.data ?? []).map((row: RevenueFeeTypeResponse, i) => (
                    <tr key={i}>
                      <td>
                        <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length], marginRight: 8 }} />
                        {row.fee_type}
                      </td>
                      <td>
                        <span className={`status-badge ${row.currency === 'IDR' ? 'badge--success' : 'badge--pending'}`}>
                          {row.currency}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {row.currency === 'DU' ? fmtDu(row.amount) : fmtCurrency(row.amount)}
                      </td>
                      <td style={{ textAlign: 'right' }}>{row.percentage.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dash-card rise-in" style={{ animationDelay: '440ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Segment Breakdown</h2>
            </div>
            <div className="dash-card-body dash-table-wrap" style={{ padding: 0 }}>
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th style={{ textAlign: 'right' }}>Amount (IDR)</th>
                    <th style={{ textAlign: 'right' }}>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {bySegment.loading ? (
                    <tr><td colSpan={3} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : (bySegment.data ?? []).map((row: RevenueBySegmentResponse, i) => (
                    <tr key={i}>
                      <td>
                        <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length], marginRight: 8 }} />
                        {row.segment}
                      </td>
                      <td style={{ textAlign: 'right' }}>{fmtCurrency(row.amount)}</td>
                      <td style={{ textAlign: 'right' }}>{row.percentage.toFixed(1)}%</td>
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
