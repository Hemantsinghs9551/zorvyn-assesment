import { useFinanceStore } from '../../store/useFinanceStore'

export function DarkModeToggle() {
  const darkMode = useFinanceStore((s) => s.darkMode)
  const setDarkMode = useFinanceStore((s) => s.actions.setDarkMode)

  return (
    <button
      type="button"
      onClick={() => setDarkMode(!darkMode)}
      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      {darkMode ? 'Light' : 'Dark'}
    </button>
  )
}

