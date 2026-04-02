import { PencilLine, Trash2 } from 'lucide-react'
import { formatMoney, parseDate } from '../../utils/finance'
import { Table, TableCell, TableHeaderCell, TableHead, TableRow } from '../table/Table'

function formatDateForTable(dateStr) {
  const d = parseDate(dateStr)
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
}

export function TransactionsTable({ transactions, canWrite, onEdit, onDelete }) {
  return (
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
        {transactions.map((t) => {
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
                      onClick={() => onEdit(t)}
                      className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
                      aria-label={`Edit ${t.title}`}
                    >
                      <PencilLine size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(t)}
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
  )
}
