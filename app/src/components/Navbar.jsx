import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/chat', label: 'Chat' },
    { to: '/laws', label: 'Laws' },
    { to: '/about', label: 'About' },
  ]

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      <div className="bg-gradient-to-r from-[#7a1e52] via-[#c72f78] to-[#ff699f] text-white">
        <div className="app-safe">
          <div className="flex items-center justify-between py-3">
            {/* Brand */}
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="h-3 w-3 md:h-3.5 md:w-3.5 rounded-full bg-white/80 shadow" aria-hidden="true"></span>
              <span className="tracking-wide font-extrabold text-lg sm:text-xl md:text-2xl">
                VidhiSathi
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-4">
              {navItems.map(i => (
                <NavLink
                  key={i.to}
                  to={i.to}
                  className={({ isActive }) =>
                    `px-2 py-1 rounded transition-colors duration-150 hover:bg-white/10 ${isActive ? 'bg-white/15' : ''}`
                  }
                >
                  {i.label}
                </NavLink>
              ))}

              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <span className="text-white/90 text-sm">Hello, {user?.name?.split(' ')[0] || 'User'}</span>
                  <button
                    onClick={logout}
                    className="btn-light btn-sm"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login" className="btn-light btn-sm">
                    Login
                  </Link>
                  <Link to="/signup" className="btn btn-sm">
                    Sign Up
                  </Link>
                </div>
              )}
            </nav>

            {/* Mobile menu button */}
            <button
              aria-label="Toggle navigation"
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setOpen(o => !o)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {open && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-sm">
          <div className="app-safe py-3 space-y-2">
            <div className="flex flex-wrap gap-2">
              {navItems.map(i => (
                <NavLink
                  key={i.to}
                  to={i.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-100 ${isActive ? 'bg-gray-100' : ''}`
                  }
                >
                  {i.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center gap-2">
              {isAuthenticated ? (
                <button
                  onClick={() => { setOpen(false); logout() }}
                  className="btn btn-block btn-sm"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-light btn-block btn-sm text-center">
                    Login
                  </Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="btn btn-block btn-sm text-center">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
} 