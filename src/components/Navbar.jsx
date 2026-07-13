import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BookOpen, LayoutGrid, BarChart3, ScanLine, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

const links = [
  { to: '/app/notes', label: 'Notes', icon: LayoutGrid },
  { to: '/app/scan', label: 'Scan', icon: ScanLine },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
]

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 bg-paper-50/90 backdrop-blur border-b border-ink-900/10">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/app/notes" className="flex items-center gap-2 font-display text-xl font-semibold text-ink-950">
          <BookOpen size={20} className="text-rust-500" strokeWidth={2.25} />
          Marginly
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-colors focus-ring ${
                  isActive
                    ? 'bg-ink-950 text-paper-50'
                    : 'text-ink-800 hover:bg-ink-900/5'
                }`
              }
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span className="text-xs font-mono text-ink-700/60 max-w-[140px] truncate">
            {user?.email}
          </span>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1.5 text-sm font-medium text-ink-800 hover:text-rust-500 transition-colors focus-ring rounded px-2 py-1"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>

        <button className="md:hidden focus-ring rounded p-1" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-900/10 bg-paper-50 px-5 py-3 flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-ink-950 text-paper-50' : 'text-ink-800'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-rust-500 text-left"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      )}
    </header>
  )
}
