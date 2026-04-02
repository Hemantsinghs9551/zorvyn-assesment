import { useMemo } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import { computeHighestSpendingCategory, computeMonthlyBalanceSeries, computeMonthlyComparison, computeSpendingByCategory, computeTotals } from '../utils/finance'
import { EmptyState } from '../components/common/EmptyState'
import { DashboardChartsSection } from '../components/dashboard/DashboardChartsSection'
import { DashboardInsightsSection } from '../components/dashboard/DashboardInsightsSection'
import { DashboardSummaryCards } from '../components/dashboard/DashboardSummaryCards'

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

      <DashboardSummaryCards totals={totals} />
      <DashboardChartsSection balanceSeries={balanceSeries} spendingByCategory={spendingByCategory} />
      <DashboardInsightsSection
        highestSpendingCategory={highestSpendingCategory}
        monthlyComparison={monthlyComparison}
        totalBalance={totals.totalBalance}
      />
    </div>
  )
}

