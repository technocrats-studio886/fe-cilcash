export default function StatusBadge({ status }: { status: string }) {
  const cls =
    status === 'SUCCESS' || status === 'CREDIT' ? 'badge--success' :
    status === 'FAILED'  || status === 'DEBIT'  ? 'badge--failed'  :
    status === 'PENDING'                         ? 'badge--pending' :
    'badge--pending'

  return <span className={`status-badge ${cls}`}>{status}</span>
}
