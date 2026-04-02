import { useMemo, useState } from 'react'
import { PencilLine, Plus, Trash2 } from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import { exportTransactionsAsCSV } from '../utils/csv'
import { filterAndSortTransactions, formatMoney, parseDate } from '../utils/finance'
import { Card } from '../components/common/Card'
import { EmptyState } from '../components/common/EmptyState'
import { Table, TableCell, TableHeaderCell, TableHead, TableRow } from '../components/table/Table'
import { Modal } from '../components/modal/Modal'
import { TransactionForm } from '../components/forms/TransactionForm'

function formatDateForTable(dateStr) {
  const d = parseDate(dateStr)
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
}

export function TransactionsPage() {
  const transactions = useFinanceStore((s) => s.transactions)
  const role = useFinanceStore((s) => s.role)
  const filters = useFinanceStore((s) => s.filters)
  const actions = useFinanceStore((s) => s.actions)

  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('add')
  const [editingId, setEditingId] = useState(null)

  const modalInitial = useMemo(() => {
    if (modalMode !== 'edit' || !editingId) return undefined
    return transactions.find((t) => t.id === editingId)
  }, [modalMode, editingId, transactions])

  const filtered = useMemo(() => filterAndSortTransactions(transactions, filters), [transactions, filters])

  const canWrite = role === 'admin'

  return (
    <div className="space-y-6">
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
            onClick={() => exportTransactionsAsCSV(filtered)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            Export CSV
          </button>

          <button
            type="button"
            disabled={!canWrite}
            onClick={() => {
              setModalMode('add')
              setEditingId(null)
              setModalOpen(true)
            }}
            className={`rounded-lg px-3 py-2 text-sm font-medium text-white shadow-sm transition ${
              canWrite
                ? 'bg-cyan-600 hover:bg-cyan-500'
                : 'cursor-not-allowed bg-cyan-700/50'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Plus size={16} /> Add
            </span>
          </button>
        </div>
      </div>

      {!canWrite && (
        <Card className="bg-slate-50 dark:bg-slate-900/40">
          <div className="text-sm text-slate-700 dark:text-slate-200">
            You are in <span className="font-semibold">Viewer</span> mode. Transaction editing is read-only.
          </div>
        </Card>
      )}

      <Card title="Explore Transactions">
        <div className="mb-4 grid gap-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <span className="mb-1 block text-xs font-medium text-transparent select-none">Search</span>
            <input
              value={filters.query}
              onChange={(e) => actions.setFilters({ query: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
              placeholder="Search by title or category..."
            />
          </div>

          <label className="md:col-span-2">
            <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Type</span>
            <select
              value={filters.type}
              onChange={(e) => actions.setFilters({ type: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>

          <label className="md:col-span-3">
            <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Sort</span>
            <div className="flex items-center gap-2">
              <select
                value={filters.sortBy}
                onChange={(e) => actions.setFilters({ sortBy: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
              </select>
              <select
                value={filters.sortDir}
                onChange={(e) => actions.setFilters({ sortDir: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
                aria-label="Sort direction"
              >
                <option value="desc">Newest first</option>
                <option value="asc">Oldest first</option>
              </select>
            </div>
          </label>

          <div className="md:col-span-2 flex items-end justify-start md:justify-end">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length}</span> of{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-200">{transactions.length}</span>
            </div>
          </div>
        </div>

        {transactions.length === 0 ? (
          <EmptyState title="No transactions yet" description="Switch to Admin mode to add your first transaction." />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No matching transactions"
            description="Try adjusting your search or filters."
            action={
              <button
                type="button"
                onClick={() => actions.setFilters({ query: '', type: 'all', sortBy: 'date', sortDir: 'desc' })}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-cyan-500"
              >
                Reset filters
              </button>
            }
          />
        ) : (
          <Table caption="Transactions">
            <TableHead>
              <TableRow>
                <TableHeaderCell>Date</TableHeaderCell>
                <TableHeaderCell>Title</TableHeaderCell>
                <TableHeaderCell>Category</TableHeaderCell>
                <TableHeaderCell>Type</TableHeaderCell>
                <TableHeaderCell className="text-right">Amount</TableHeaderCell>
                <TableHeaderCell className="text-right">Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <tbody>
              {filtered.map((t) => {
                const signedAmount = t.type === 'income' ? t.amount : -t.amount
                const amountClass =
                  t.type === 'income'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                return (
                  <TableRow key={t.id}>
                    <TableCell>{formatDateForTable(t.date)}</TableCell>
                    <TableCell className="font-medium text-slate-800 dark:text-slate-100">{t.title}</TableCell>
                    <TableCell className="text-slate-700 dark:text-slate-200">{t.category}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                          t.type === 'income'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
                        }`}
                      >
                        {t.type === 'income' ? 'Income' : 'Expense'}
                      </span>
                    </TableCell>
                    <TableCell align="right" className={amountClass}>
                      {t.type === 'income' ? '+' : '-'}
                      {formatMoney(Math.abs(signedAmount))}
                    </TableCell>
                    <TableCell align="right">
                      {canWrite ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setModalMode('edit')
                              setEditingId(t.id)
                              setModalOpen(true)
                            }}
                            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
                            aria-label={`Edit ${t.title}`}
                          >
                            <PencilLine size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const ok = window.confirm(`Delete transaction "${t.title}"?`)
                              if (!ok) return
                              actions.deleteTransaction(t.id)
                            }}
                            className="rounded-lg border border-slate-200 bg-white p-2 text-rose-700 hover:bg-rose-50 dark:border-slate-800 dark:bg-slate-950 dark:text-rose-300 dark:hover:bg-rose-900/20"
                            aria-label={`Delete ${t.title}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </tbody>
          </Table>
        )}
      </Card>

      <Modal
        open={modalOpen}
        title={modalMode === 'add' ? 'Add Transaction' : 'Edit Transaction'}
        onClose={() => setModalOpen(false)}
      >
        <TransactionForm
          initial={modalInitial}
          onCancel={() => setModalOpen(false)}
          onSubmit={(payload) => {
            if (modalMode === 'add') {
              actions.addTransaction(payload)
            } else if (modalMode === 'edit' && editingId) {
              actions.editTransaction(editingId, payload)
            }
            setModalOpen(false)
          }}
        />
      </Modal>
    </div>
  )
}


