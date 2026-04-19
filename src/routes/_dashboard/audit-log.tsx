import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { fmtDateTime } from '../../data/mock'
import { getAuditLogs } from '../../lib/api'
import { useAsync } from '../../lib/useAsync'

export const Route = createFileRoute('/_dashboard/audit-log')({
  component: AuditLogPage,
})

function AuditLogPage() {
  const [actionFilter, setActionFilter] = useState('')

  const result = useAsync(
    () => getAuditLogs({
      page: 1,
      limit: 100,
      action: actionFilter || undefined,
    }),
    [actionFilter],
  )

  const rawData = result.data?.payload
  const data = Array.isArray(rawData) ? rawData : []

  return (
    <div>
      <div className="dash-section">
        <div className="dash-card rise-in">
          {/* Filter bar */}
          <div className="dash-filter-bar">
            <input
              type="text"
              className="dash-filter-input"
              placeholder="Filter by action (e.g. USER_LOGIN)…"
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              style={{ minWidth: 240 }}
            />

            <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--c-text-muted)' }}>
              {result.data ? `${result.data.meta.total_records} entries` : '—'}
            </span>
          </div>

          {/* Table */}
          <div className="dash-card-body dash-card-body--flush">
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Actor</th>
                    <th>Action</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((e) => (
                    <tr key={e.id}>
                      <td className="cell-secondary">{fmtDateTime(e.timestamp)}</td>
                      <td>
                        <span className="status-badge badge--admin">
                          {e.actor_name ?? e.actor_id}
                        </span>
                      </td>
                      <td>
                        <code style={{
                          fontSize: '0.75rem',
                          padding: '2px 8px',
                          borderRadius: 4,
                          background: 'var(--c-bg)',
                          border: '1px solid var(--c-border)',
                          color: 'var(--c-text-secondary)',
                        }}>
                          {e.action}
                        </code>
                      </td>
                      <td className="cell-secondary">{e.description}</td>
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
