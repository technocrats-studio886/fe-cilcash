import { Link } from '@tanstack/react-router'
import {
  LayoutDashboard,
  ArrowLeftRight,
  TrendingUp,
  Users,
  BookOpen,
  Receipt,
  ClipboardList,
  Coins,
  Repeat2,
  Handshake,
} from 'lucide-react'

const navItems = [
  { to: '/' as const, label: 'Overview', icon: LayoutDashboard },
  { to: '/cash-flow' as const, label: 'Cash Flow', icon: ArrowLeftRight },
  { to: '/du-circulation' as const, label: 'DU Circulation', icon: Repeat2 },
  { to: '/revenue' as const, label: 'Revenue', icon: TrendingUp },
  { to: '/users' as const, label: 'Users', icon: Users },
  { to: '/ledger' as const, label: 'Ledger', icon: BookOpen, highlight: true },
  { to: '/transactions' as const, label: 'Transactions', icon: Receipt },
  { to: '/affiliate' as const, label: 'Affiliate', icon: Handshake },
  { to: '/audit-log' as const, label: 'Audit Log', icon: ClipboardList },
]

export default function Sidebar() {
  return (
    <aside className="dash-sidebar">
      <div className="dash-sidebar-brand">
        <div className="dash-sidebar-logo">
          <Coins size={18} strokeWidth={2.5} />
        </div>
        <span className="dash-sidebar-title">CilCash</span>
      </div>

      <nav className="dash-sidebar-nav">
        <div className="dash-sidebar-section-label">Monitor</div>
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`dash-sidebar-link${item.highlight ? ' dash-sidebar-link--highlight' : ''}`}
            activeProps={{
              className: `dash-sidebar-link dash-sidebar-link--active${item.highlight ? ' dash-sidebar-link--highlight' : ''}`,
            }}
            activeOptions={{ exact: item.to === '/' }}
          >
            <item.icon size={16} strokeWidth={1.75} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

    </aside>
  )
}
