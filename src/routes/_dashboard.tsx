import { createFileRoute, Outlet, useMatches } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar'
import Topbar from '../components/dashboard/Topbar'
import { isAuthenticated } from '../lib/tokenStore'
import { redirectToLogin } from '../lib/apiClient'

const routeTitles: Record<string, string> = {
  '/': 'Overview',
  '/cash-flow': 'Cash Flow',
  '/du-circulation': 'DU Circulation',
  '/revenue': 'Revenue',
  '/users': 'Users',
  '/ledger': 'Ledger',
  '/transactions': 'Transactions',
  '/affiliate': 'Affiliate',
  '/audit-log': 'Audit Log',
}

export const Route = createFileRoute('/_dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!isAuthenticated()) {
      redirectToLogin()
    } else {
      setReady(true)
    }
  }, [])

  const matches = useMatches()
  const lastMatch = matches[matches.length - 1]
  const path = lastMatch?.pathname ?? '/'
  const title = routeTitles[path] ?? 'Dashboard'

  if (!ready) return null

  return (
    <div className="dash-layout">
      <Sidebar />
      <Topbar title={title} />
      <main className="dash-content">
        <Outlet />
      </main>
    </div>
  )
}
