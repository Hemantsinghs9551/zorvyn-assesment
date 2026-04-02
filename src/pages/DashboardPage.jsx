import { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useFinanceStore } from '../store/useFinanceStore'
import { computeHighestSpendingCategory, computeMonthlyBalanceSeries, computeMonthlyComparison, computeSpendingByCategory, computeTotals } from '../utils/finance'
import { formatMoney } from '../utils/finance'
import { ChartContainer } from '../components/charts/ChartContainer'
import { Card } from '../components/common/Card'
import { EmptyState } from '../components/common/EmptyState'

const pieColors = ['#06b6d4', '#22c55e', '#f97316', '#3b82f6', '#a855f7', '#ef4444', '#f59e0b']

export function DashboardPage() {
  const transactions = useFinanceStore((s) => s.transactions)

  const totals = useMemo(() => computeTotals(transactions), [transactions])
  const balanceSeries = useMemo(() => computeMonthlyBalanceSeries(transactions), [transactions])
  const spendingByCategory = useMemo(() => computeSpendingByCategory(transactions, 6), [transactions])
  const highestSpendingCategory = useMemo(() => computeHighestSpendingCategory(transactions), [transactions])
  const monthlyComparison = useMemo(() => computeMonthlyComparison(transactions), [transactions])

  if (transactions.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <EmptyState
          title="No transactions yet"
          description="Add income and expenses to see charts and insights."
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Total Balance" className="h-full">
          <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {formatMoney(totals.totalBalance)}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Income minus expenses
          </div>
        </Card>

        <Card title="Total Income" className="h-full">
          <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">
            {formatMoney(totals.totalIncome)}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            All recorded income
          </div>
        </Card>

        <Card title="Total Expenses" className="h-full">
          <div className="text-3xl font-bold text-rose-700 dark:text-rose-300">
            {formatMoney(totals.totalExpense)}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            All recorded expenses
          </div>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <ChartContainer title="Balance Over Time" subtitle="Cumulative monthly balance">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={balanceSeries} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <XAxis dataKey="month" stroke="currentColor" tick={{ fontSize: 12 }} />
              <YAxis stroke="currentColor" tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => formatMoney(Number(value))}
                labelFormatter={(label) => `Month: ${label}`}
              />
              <Line
                type="monotone"
                dataKey="balance"
                name="Balance"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Spending Breakdown" subtitle="Top expense categories">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                formatter={(value) => formatMoney(Number(value))}
                contentStyle={{
                  borderRadius: 12,
                }}
              />
              <Pie
                data={spendingByCategory}
                dataKey="value"
                nameKey="category"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={2}
                label={false}
              >
                {spendingByCategory.map((entry, index) => (
                  <Cell key={entry.category} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </section>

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
              <div className="text-xl font-bold">
                {formatMoney(monthlyComparison.current.savings)}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {monthlyComparison.previousLabel}
              </div>
              <div className="text-xl font-bold">
                {formatMoney(monthlyComparison.previous.savings)}
              </div>
            </div>
            <div className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">
              <span className="font-semibold">Δ Savings:</span>{' '}
              <span
                className={
                  monthlyComparison.delta >= 0
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }
              >
                {formatMoney(monthlyComparison.delta)}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Total Savings" className="h-full">
          <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">
            {formatMoney(totals.totalBalance)}
          </div>
          <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Computed as income - expenses across all time.
          </div>
        </Card>
      </section>
    </div>
  )
}

