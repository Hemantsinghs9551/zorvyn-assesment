import { Card } from '../common/Card'
import { formatMoney } from '../../utils/finance'

export function DashboardInsightsSection({ highestSpendingCategory, monthlyComparison, totalBalance }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <Card title="Highest Spending Category" className="h-full">
        {highestSpendingCategory ? (
          <>
            <div className="text-2xl font-bold">{highestSpendingCategory.category}</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Total spent: {formatMoney(highestSpendingCategory.value)}
            </div>
          </>
        ) : (
          <div className="text-sm text-slate-600 dark:text-slate-300">No expenses recorded.</div>
        )}
      </Card>

      <Card title="Monthly Comparison" className="h-full">
        <div className="space-y-3">
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {monthlyComparison.currentLabel}
            </div>
            <div className="text-xl font-bold">{formatMoney(monthlyComparison.current.savings)}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {monthlyComparison.previousLabel}
            </div>
            <div className="text-xl font-bold">{formatMoney(monthlyComparison.previous.savings)}</div>
          </div>
          <div className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">
            <span className="font-semibold">Δ Savings:</span>{' '}
            <span
              className={
                monthlyComparison.delta >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
              }
            >
              {formatMoney(monthlyComparison.delta)}
            </span>
          </div>
        </div>
      </Card>

      <Card title="Total Savings" className="h-full">
        <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">{formatMoney(totalBalance)}</div>
        <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Computed as income - expenses across all time.
        </div>
      </Card>
    </section>
  )
}
