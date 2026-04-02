import { useFinanceStore } from '../../store/useFinanceStore'

const roleLabel = {
  admin: 'Admin',
  viewer: 'Viewer',
}

export function RoleSwitcher() {
  const role = useFinanceStore((s) => s.role)
  const setRole = useFinanceStore((s) => s.actions.setRole)

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Role</span>
      <div className="relative">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="appearance-none rounded-lg border border-slate-200 bg-white py-1 pl-2 pr-7 text-sm text-slate-900 outline-none transition hover:bg-slate-50 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          aria-label="Role switcher"
        >
          <option value="admin">{roleLabel.admin}</option>
          <option value="viewer">{roleLabel.viewer}</option>
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-500 dark:text-slate-400">
          ▾
        </span>
      </div>
    </div>
  )
}

