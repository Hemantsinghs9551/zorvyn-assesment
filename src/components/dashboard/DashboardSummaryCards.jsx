import { Card } from '../common/Card'
import { formatMoney } from '../../utils/finance'

export function DashboardSummaryCards({ totals }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card title="Total Balance" className="h-full">
        <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{formatMoney(totals.totalBalance)}</div>
        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Income minus expenses</div>
      </Card>

      <Card title="Total Income" className="h-full">
        <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">{formatMoney(totals.totalIncome)}</div>
        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">All recorded income</div>
      </Card>

      <Card title="Total Expenses" className="h-full">
        <div className="text-3xl font-bold text-rose-700 dark:text-rose-300">{formatMoney(totals.totalExpense)}</div>
        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">All recorded expenses</div>
      </Card>
    </section>
  )
}
