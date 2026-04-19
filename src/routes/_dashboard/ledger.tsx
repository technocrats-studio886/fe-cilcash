import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { fmtCurrency, fmtDateTime, fmtNumber } from '../../data/mock'
import { getLedger, type LedgerEntryDto } from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/ledger')({
  component: LedgerPage,
})

const PAGE_SIZE = 20

function fmtAmount(amount: number): string {
  return fmtNumber(amount) + ' DU'
}

function LedgerPage() {
  const [page, setPage]               = useState(1)
  const [typeFilter, setTypeFilter]   = useState('')
  const [currencyFilter, setCurrency] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearch, setDebounced] = useState('')

  const result = useAsync(
    () => getLedger({
      page,
      limit: PAGE_SIZE,
      type:     typeFilter     || undefined,
      currency: currencyFilter || undefined,
      search:   debouncedSearch || undefined,
    }),
    [page, typeFilter, currencyFilter, debouncedSearch],
  )

  const rawData   = result.data?.payload.entries
  const data      = Array.isArray(rawData) ? rawData : []
  const meta      = result.data?.payload.meta
  const totalPages = meta?.total_pages ?? 1

  const handleSearch = (val: string) => {
    setSearchQuery(val)
    setPage(1)
    clearTimeout((handleSearch as any)._t)
    ;(handleSearch as any)._t = setTimeout(() => setDebounced(val), 400)
  }

  const handleFilter = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    setter(e.target.value)
    setPage(1)
  }
  console.log( result )
  return (
    <div>
      <div className="dash-section">
        <div className="dash-card rise-in">
          {/* ── Filter Bar ──────────────────────────────────── */}
          <div className="dash-ssssssssssssssssszfilter-bar">
            <select
              className="dash-filter-select"
              value={currencyFilter}
              onChange={handleFilter(setCurrency)}
            >
              <option value="">All Currencies</option>
              <option value="IDR">IDR</option>
              <option value="DU">DU</option>
            </select>

            <select
              className="dash-filter-select"
              value={typeFilter}
              onChange={handleFilter(setTypeFilter)}
            >
              <option value="">All Types</option>
              <option value="top-up">Top-up</option>
              <option value="withdrawal">Withdrawal</option>
              <option value="fee">Fee</option>
              <option value="refund">Refund</option>
            </select>

            <input
              type="text"
              className="dash-filter-input"
              placeholder="Search Ref ID, description, actor…"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ flex: 1, minWidth: 200 }}
            />

            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--c-text-muted)', whiteSpace: 'nowrap' }}>
              {meta ? `${meta.total_records.toLocaleString()} entries` : '—'}
            </span>
          </div>

          {/* ── Table ───────────────────────────────────────── */}
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>User / Actor</th>
                    <th>Type</th>
                    <th style={{ textAlign: 'right' }}>Debit</th>
                    <th style={{ textAlign: 'right' }}>Credit</th>
                    <th style={{ textAlign: 'right' }}>Balance</th>
                    <th>Ref ID</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {result.loading ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>Loading…</td>
                    </tr>
                  ) : data.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: 'var(--c-text-muted)' }}>No entries found</td>
                    </tr>
                  ) : data.map((e: LedgerEntryDto) => (
                    <tr key={e.id}>
                      <td className="cell-secondary">{fmtDateTime(e.date)}</td>
                      <td>
                        {e.actor === 'SYSTEM'
                          ? <span className="status-badge badge--system">SYSTEM</span>
                          : <span className="cell-user">{e.actor}</span>
                        }
                      </td>
                      <td>
                        <span className={`status-badge ${e.type === 'CREDIT' ? 'badge--success' : 'badge--danger'}`}>
                          {e.type}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {e.debit > 0
                          ? <span className="cell-debit">{fmtAmount(e.debit)}</span>
                          : <span className="cell-secondary">—</span>
                        }
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {e.credit > 0
                          ? <span className="cell-credit">{fmtAmount(e.credit)}</span>
                          : <span className="cell-secondary">—</span>
                        }
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className={`cell-amount ${e.running_balance >= 0 ? 'cell-credit' : 'cell-debit'}`}>
                          {fmtAmount(Math.abs(e.running_balance))}
                        </span>
                      </td>
                      <td className="cell-mono">{e.ref_id}</td>
                      <td className="cell-secondary">{e.description}</td>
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
                  ({meta.total_records.toLocaleString()} entries)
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
