import { Search, Bell, ChevronDown, LogOut } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import ThemeToggle from '../ThemeToggle'
import { clearTokens } from '../../lib/tokenStore'
import { redirectToLogin } from '../../lib/apiClient'

const ranges = ['Today', '7d', '30d', 'Custom'] as const

export default function Topbar({ title }: { title: string }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleLogout() {
    clearTokens()
    redirectToLogin()
  }

  return (
    <header className="dash-topbar">
      <div className="dash-topbar-left">
        <h1 className="dash-topbar-title">{title}</h1>
      </div>

      <div className="dash-topbar-right">
        {/* Date Range Picker */}
        <div className="dash-date-picker">
          {ranges.map((r) => (
            <button
              key={r}
              className={`dash-date-btn${r === '30d' ? ' dash-date-btn--active' : ''}`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="dash-search">
          <Search size={16} className="dash-search-icon" />
          <input
            type="text"
            placeholder="Search user or transaction…"
            className="dash-search-input"
          />
        </div>

        {/* Actions */}
        <button className="dash-icon-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="dash-notif-dot" />
        </button>

        <ThemeToggle />

        {/* Profile Dropdown */}
        <div className="dash-profile-wrapper" ref={profileRef}>
          <button
            className="dash-profile-btn"
            onClick={() => setProfileOpen((o) => !o)}
            aria-expanded={profileOpen}
          >
            <div className="dash-avatar">AZ</div>
            <span className="dash-profile-name">Admin</span>
            <ChevronDown size={14} className={profileOpen ? 'dash-chevron--open' : ''} />
          </button>

          {profileOpen && (
            <div className="dash-profile-dropdown">
              <button className="dash-profile-dropdown-item dash-profile-dropdown-item--danger" onClick={handleLogout}>
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
