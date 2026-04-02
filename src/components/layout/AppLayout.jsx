import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { DarkModeToggle } from '../common/DarkModeToggle'
import { RoleSwitcher } from '../common/RoleSwitcher'
import { useFinanceStore } from '../../store/useFinanceStore'

export function AppLayout({ children }) {
  const darkMode = useFinanceStore((s) => s.darkMode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}

function AppHeader() {
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm transition ${
      isActive
        ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-50'
        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600 text-white shadow-sm">
              $
            </div>
            <div>
              <div className="text-sm font-semibold leading-tight">Finance Dashboard</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Insights from your transactions</div>
            </div>
          </div>

          <nav className="hidden items-center gap-2 sm:flex" aria-label="Primary navigation">
            <NavLink to="/" className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/transactions" className={navLinkClass}>
              Transactions
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <RoleSwitcher />
            <DarkModeToggle />
          </div>
        </div>

        <nav className="mt-3 grid grid-cols-2 gap-2 sm:hidden" aria-label="Primary navigation mobile">
          <NavLink to="/" className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/transactions" className={navLinkClass}>
            Transactions
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

