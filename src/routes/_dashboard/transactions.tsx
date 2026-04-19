import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { fmtCurrency, fmtNumber, fmtDateTime } from '../../data/mock'
import { getTransactions } from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/transactions')({
  component: TransactionsPage,
})

const PAGE_SIZE = 20

function fmtTxAmount(amount: number): string {
  return `${fmtNumber(amount)} DU`
}

function TransactionsPage() {
  const [page, setPage]               = useState(1)
  const [statusFilter, setStatus]     = useState('')
  const [typeFilter, setType]         = useState('')
  const [currencyFilter, setCurrency] = useState('')

  const result = useAsync(
    () => getTransactions({
      page,
      limit:    PAGE_SIZE,
      status:   statusFilter   || undefined,
      type:     typeFilter     || undefined,
      currency: currencyFilter || undefined,
    }),
    [page, statusFilter, typeFilter, currencyFilter],
  )

  const rawData  = result.data?.payload
  const data      = Array.isArray(rawData) ? rawData : []
  const meta      = result.data?.meta
  const totalPages = meta?.total_pages ?? 1

  const handleFilter = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div>
      <div className="dash-section">
        <div className="dash-card rise-in">
          {/* ── Filter Bar ──────────────────────────────────── */}
          <div className="dash-filter-bar">
            <select className="dash-filter-select" value={statusFilter} onChange={handleFilter(setStatus)}>
              <option value="">All Statuses</option>
              <option value="SUCCESS">Success</option>
              <option value="PENDING">Pending</option>
              <option value="FAILED">Failed</option>
            </select>

            <select className="dash-filter-select" value={typeFilter} onChange={handleFilter(setType)}>
              <option value="">All Types</option>
              <option value="top-up">Top-up</option>
              <option value="withdrawal">Withdrawal</option>
              <option value="transfer">Transfer</option>
              <option value="payment">Payment</option>
            </select>

            <select className="dash-filter-select" value={currencyFilter} onChange={handleFilter(setCurrency)}>
              <option value="">All Currencies</option>
              <option value="IDR">IDR</option>
              <option value="DU">DU</option>
            </select>

            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--c-text-muted)', whiteSpace: 'nowrap' }}>
              {meta ? `${meta.total_records.toLocaleString()} transactions` : '—'}
            </span>
          </div>

          {/* ── Table ───────────────────────────────────────── */}
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                    <th>Currency</th>
                    <th>Status</th>
                    <th>Method</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {result.loading ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td>
                    </tr>
                  ) : data.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No transactions found</td>
                    </tr>
                  ) : data.map((tx) => (
                    <tr key={tx.id}>
                      <td className="cell-mono">{tx.id}</td>
                      <td className="cell-user">{tx.user_name ?? tx.user_id}</td>
                      <td className="cell-amount" style={{ textAlign: 'right' }}>
                        {fmtTxAmount(tx.amount)}
                      </td>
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

          {/* ── Pagination ──────────────────────────────────── */}
          {meta && meta.total_pages > 1 && (
            <div className="dash-pagination">
              <span>
                Page {meta.current_page} of {meta.total_pages}
                <span style={{ marginLeft: 12, color: 'var(--c-text-muted)' }}>
                  ({meta.total_records.toLocaleString()} transactions)
                </span>
              </span>
              <div className="dash-pagination-btns">
                <button
                  className="dash-page-btn"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page <= 1}
                >
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const start = Math.max(1, Math.min(page - 2, totalPages - 4))
                  const p = start + i
                  return (
                    <button
                      key={p}
                      className={`dash-page-btn${p === page ? ' dash-page-btn--active' : ''}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  )
                })}
                <button
                  className="dash-page-btn"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
