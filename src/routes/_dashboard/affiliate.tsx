import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import KpiCard from '../../components/dashboard/KpiCard'
import { ClientOnly } from '../../components/ClientOnly'
import { fmtNumber, fmtShortDate, fmtDateTime } from '../../data/mock'
import {
  getAffiliateSummary,
  getCommissionIssued,
  getTopAffiliators,
  getAffiliators,
  getCommissionClaims,
  type AffiliatorItemResponse,
  type CommissionClaimItemResponse,
} from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/affiliate')({
  component: AffiliatePage,
})

function fmtDu(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M DU`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k DU`
  return `${fmtNumber(n)} DU`
}

const CLAIM_STATUS_MAP: Record<CommissionClaimItemResponse['status'], string> = {
  REQUESTED: 'badge--pending',
  APPROVED: 'badge--success',
  REJECTED: 'badge--failed',
}

export default function AffiliatePage() {
  const [claimStatusFilter, setClaimStatusFilter] = useState('')

  const summary = useAsync(() => getAffiliateSummary('30d'))
  const commissionIssued = useAsync(() => getCommissionIssued('30d'))
  const topAffiliators = useAsync(() => getTopAffiliators(10))
  const affiliators = useAsync(() => getAffiliators({ limit: 20 }))
  const claims = useAsync(
    () => getCommissionClaims({ limit: 20, status: claimStatusFilter || undefined }),
    [claimStatusFilter],
  )

  return (
    <div>
      {/* KPI Cards */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--kpi">
          <div className="rise-in">
            <KpiCard
              label="Total Affiliators"
              value={summary.data ? fmtNumber(summary.data.total_affiliators) : '—'}
              delta={0}
              icon="handshake"
              accent="teal"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '60ms' }}>
            <KpiCard
              label="Commission Pending"
              value={summary.data ? fmtDu(summary.data.commission_pending_du) : '—'}
              delta={0}
              icon="clock"
              accent="amber"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '120ms' }}>
            <KpiCard
              label="Commission Claimed"
              value={summary.data ? fmtDu(summary.data.commission_claimed_du) : '—'}
              delta={0}
              icon="check-circle"
              accent="green"
            />
          </div>
          <div className="rise-in" style={{ animationDelay: '180ms' }}>
            <KpiCard
              label="Total Referrals"
              value={summary.data ? fmtNumber(summary.data.total_referrals) : '—'}
              delta={0}
              icon="users"
              accent="teal"
            />
          </div>
        </div>
      </div>

      {/* Commission Issued + Top Affiliators */}
      <div className="dash-section">
        <div className="dash-grid dash-grid--2">
          {/* Commission Issued Bar Chart */}
          <div className="dash-card rise-in" style={{ animationDelay: '200ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Commission Issued</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>DU per hari · last 30d</span>
            </div>
            <div className="dash-card-body">
              <div className="chart-container">
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={commissionIssued.data ?? []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="date" tickFormatter={fmtShortDate} tick={{ fontSize: 11 }} />
                      <YAxis tickFormatter={(v: number) => fmtDu(v)} tick={{ fontSize: 11 }} width={70} />
                      <Tooltip formatter={(v: any) => fmtDu(Number(v))} labelFormatter={(l: any) => fmtShortDate(String(l))} />
                      <Bar dataKey="amount_du" name="Commission (DU)" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ClientOnly>
              </div>
            </div>
          </div>

          {/* Top Affiliators Horizontal Bar */}
          <div className="dash-card rise-in" style={{ animationDelay: '260ms' }}>
            <div className="dash-card-header">
              <h2 className="dash-card-title">Top Affiliators</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>By commission earned</span>
            </div>
            <div className="dash-card-body">
              <div className="chart-container">
                <ClientOnly fallback={<div className="chart-placeholder" />}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={topAffiliators.data ?? []}
                      layout="vertical"
                      margin={{ top: 5, right: 20, left: 80, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" tickFormatter={(v: number) => fmtDu(v)} tick={{ fontSize: 11 }} />
                      <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
                      <Tooltip formatter={(v: any) => fmtDu(Number(v))} />
                      <Bar dataKey="commission_earned_du" name="Commission (DU)" fill="#4fb8b2" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ClientOnly>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Affiliator List */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '320ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Affiliator List</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
              {affiliators.data?.meta.total_records ?? 0} affiliators
            </span>
          </div>
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Code</th>
                    <th style={{ textAlign: 'right' }}>Referrals</th>
                    <th style={{ textAlign: 'right' }}>Commission %</th>
                    <th style={{ textAlign: 'right' }}>Pending DU</th>
                    <th style={{ textAlign: 'right' }}>Claimed DU</th>
                    <th>Status</th>
                    <th>Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {affiliators.loading ? (
                    <tr><td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : (affiliators.data?.payload ?? []).length === 0 ? (
                    <tr><td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : (affiliators.data?.payload ?? []).map((a: AffiliatorItemResponse) => (
                    <tr key={a.affiliate_id}>
                      <td className="cell-mono">{a.user_id}</td>
                      <td className="cell-user">{a.name ?? '—'}</td>
                      <td>
                        <span style={{
                          fontFamily: 'monospace',
                          fontSize: '0.8rem',
                          background: 'var(--c-accent-soft)',
                          color: 'var(--c-accent-text)',
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontWeight: 600,
                        }}>
                          {a.code}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>{fmtNumber(a.referral_count)}</td>
                      <td style={{ textAlign: 'right' }}>{a.current_percentage.toFixed(1)}%</td>
                      <td style={{ textAlign: 'right', color: 'var(--c-warning-text)', fontWeight: 600 }}>
                        {fmtDu(a.pending_du)}
                      </td>
                      <td style={{ textAlign: 'right', color: 'var(--c-success-text)', fontWeight: 600 }}>
                        {fmtDu(a.claimed_du)}
                      </td>
                      <td>
                        <span className={`status-badge ${a.is_active ? 'badge--success' : 'badge--failed'}`}>
                          {a.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="cell-secondary">{a.last_active ? fmtDateTime(a.last_active) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Commission Claims */}
      <div className="dash-section">
        <div className="dash-card rise-in" style={{ animationDelay: '380ms' }}>
          <div className="dash-card-header">
            <h2 className="dash-card-title">Commission Claims</h2>
          </div>

          {/* Filter bar */}
          <div className="dash-filter-bar">
            <select
              className="dash-filter-select"
              value={claimStatusFilter}
              onChange={e => setClaimStatusFilter(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="REQUESTED">Requested</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
              {claims.data?.meta.total_records ?? 0} entries
            </span>
          </div>

          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Claim ID</th>
                    <th>Affiliator</th>
                    <th style={{ textAlign: 'right' }}>Amount (DU)</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.loading ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td></tr>
                  ) : (claims.data?.payload ?? []).length === 0 ? (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No data</td></tr>
                  ) : (claims.data?.payload ?? []).map((c: CommissionClaimItemResponse) => (
                    <tr key={c.claim_id}>
                      <td className="cell-mono">#{c.claim_id}</td>
                      <td className="cell-user">{c.affiliator_name ?? `Affiliate #${c.affiliate_id}`}</td>
                      <td style={{ textAlign: 'right' }} className="cell-amount">{fmtDu(c.amount_du)}</td>
                      <td>
                        <span className={`status-badge ${CLAIM_STATUS_MAP[c.status]}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="cell-secondary">{fmtDateTime(c.created_at)}</td>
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
