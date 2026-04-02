import { Plus } from 'lucide-react'

export function TransactionsHeader({ canWrite, onExport, onAdd }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold">Transactions</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Search, filter, sort, and manage your income/expenses.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onExport}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          Export CSV
        </button>

        <button
          type="button"
          disabled={!canWrite}
          onClick={onAdd}
          className={`rounded-lg px-3 py-2 text-sm font-medium text-white shadow-sm transition ${
            canWrite ? 'bg-cyan-600 hover:bg-cyan-500' : 'cursor-not-allowed bg-cyan-700/50'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Plus size={16} /> Add
          </span>
        </button>
      </div>
    </div>
  )
}
