import { useMemo, useState } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import { exportTransactionsAsCSV } from '../utils/csv'
import { filterAndSortTransactions } from '../utils/finance'
import { Card } from '../components/common/Card'
import { EmptyState } from '../components/common/EmptyState'
import { TransactionModal } from '../components/transactions/TransactionModal'
import { TransactionsFilters } from '../components/transactions/TransactionsFilters'
import { TransactionsHeader } from '../components/transactions/TransactionsHeader'
import { TransactionsTable } from '../components/transactions/TransactionsTable'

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
      <TransactionsHeader
        canWrite={canWrite}
        onExport={() => exportTransactionsAsCSV(filtered)}
        onAdd={() => {
          setModalMode('add')
          setEditingId(null)
          setModalOpen(true)
        }}
      />

      {!canWrite && (
        <Card className="bg-slate-50 dark:bg-slate-900/40">
          <div className="text-sm text-slate-700 dark:text-slate-200">
            You are in <span className="font-semibold">Viewer</span> mode. Transaction editing is read-only.
          </div>
        </Card>
      )}

      <Card title="Explore Transactions">
        <TransactionsFilters
          filters={filters}
          onChangeFilters={actions.setFilters}
          filteredCount={filtered.length}
          totalCount={transactions.length}
        />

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
          <TransactionsTable
            transactions={filtered}
            canWrite={canWrite}
            onEdit={(transaction) => {
              setModalMode('edit')
              setEditingId(transaction.id)
              setModalOpen(true)
            }}
            onDelete={(transaction) => {
              const ok = window.confirm(`Delete transaction "${transaction.title}"?`)
              if (!ok) return
              actions.deleteTransaction(transaction.id)
            }}
          />
        )}
      </Card>

      <TransactionModal
        open={modalOpen}
        mode={modalMode}
        initial={modalInitial}
        editingId={editingId}
        onClose={() => setModalOpen(false)}
        onCreate={actions.addTransaction}
        onUpdate={actions.editTransaction}
      />
    </div>
  )
}


