import {
  TrendingUp,
  TrendingDown,
  Banknote,
  Users,
  ArrowLeftRight,
  Activity,
  DollarSign,
  UserPlus,
  Coins,
  ArrowUpCircle,
  Flame,
  Wallet,
  Handshake,
  Clock,
  CheckCircle,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  banknote: Banknote,
  users: Users,
  'arrow-left-right': ArrowLeftRight,
  activity: Activity,
  'dollar-sign': DollarSign,
  'user-plus': UserPlus,
  coins: Coins,
  'arrow-up-circle': ArrowUpCircle,
  flame: Flame,
  wallet: Wallet,
  handshake: Handshake,
  clock: Clock,
  'check-circle': CheckCircle,
  'trending-up': TrendingUp,
}

interface KpiCardProps {
  label: string
  value: string
  delta?: number
  icon?: string
  accent?: 'teal' | 'green' | 'red' | 'amber'
}

export default function KpiCard({ label, value, delta, icon, accent = 'teal' }: KpiCardProps) {
  const Icon = icon ? (iconMap[icon] ?? null) : null
  const isPositive = delta !== undefined && delta >= 0

  return (
    <div className={`kpi-card kpi-card--${accent}`}>
      <div className="kpi-card-header">
        <span className="kpi-card-label">{label}</span>
        {Icon && (
          <div className="kpi-card-icon">
            <Icon size={15} />
          </div>
        )}
      </div>
      <div className="kpi-card-value">{value}</div>
      {delta !== undefined && (
        <div className={`kpi-card-delta ${isPositive ? 'kpi-delta--up' : 'kpi-delta--down'}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{isPositive ? '+' : ''}{delta}% vs prior period</span>
        </div>
      )}
    </div>
  )
}
