import { addMonths, format, parseISO, startOfMonth, subMonths } from 'date-fns'

export function parseDate(dateStr) {
  // Treat YYYY-MM-DD as local time midnight to avoid timezone surprises.
  const d = parseISO(dateStr)
  if (Number.isNaN(d.getTime())) return new Date()
  return d
}

export function formatMoney(amount) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function computeTotals(transactions) {
  let income = 0
  let expense = 0
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount
    else expense += t.amount
  }
  return {
    totalIncome: income,
    totalExpense: expense,
    totalBalance: income - expense,
  }
}

function monthKeyFor(dateStr) {
  const d = parseDate(dateStr)
  return format(d, 'yyyy-MM')
}

export function computeMonthlyBalanceSeries(transactions) {
  // Line chart: cumulative balance per month.
  const byMonth = new Map()
  for (const t of transactions) {
    const key = monthKeyFor(t.date)
    const current = byMonth.get(key) ?? { income: 0, expense: 0 }
    if (t.type === 'income') current.income += t.amount
    else current.expense += t.amount
    byMonth.set(key, current)
  }

  const monthKeys = Array.from(byMonth.keys()).sort()

  // Build cumulative from the first month.
  let running = 0
  return monthKeys.map((key) => {
    const [y, m] = key.split('-').map((x) => Number(x))
    const monthStart = startOfMonth(new Date(y, m - 1, 1))
    const bucket = byMonth.get(key)
    const net = bucket.income - bucket.expense
    running += net
    return {
      month: format(monthStart, 'MMM yyyy'),
      balance: running,
      income: bucket.income,
      expense: bucket.expense,
    }
  })
}

export function computeSpendingByCategory(transactions, topN = 6) {
  const map = new Map()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }

  const sorted = Array.from(map.entries())
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value)

  const top = sorted.slice(0, topN)
  const rest = sorted.slice(topN).reduce((sum, x) => sum + x.value, 0)
  const other = rest > 0 ? [{ category: 'Other', value: rest }] : []

  return [...top, ...other]
}

export function computeHighestSpendingCategory(transactions) {
  const spending = computeSpendingByCategory(transactions, 999)
  const top = spending[0]
  if (!top) return null
  return top
}

export function computeMonthlyComparison(transactions) {
  const now = new Date()
  const currentMonth = startOfMonth(now)
  const previousMonth = subMonths(currentMonth, 1)

  const currentKey = format(currentMonth, 'yyyy-MM')
  const previousKey = format(previousMonth, 'yyyy-MM')

  const totalsByMonth = (key) => {
    let income = 0
    let expense = 0
    for (const t of transactions) {
      const k = monthKeyFor(t.date)
      if (k !== key) continue
      if (t.type === 'income') income += t.amount
      else expense += t.amount
    }
    return { income, expense, savings: income - expense }
  }

  const current = totalsByMonth(currentKey)
  const previous = totalsByMonth(previousKey)
  const delta = current.savings - previous.savings

  return {
    currentLabel: format(currentMonth, 'MMM yyyy'),
    previousLabel: format(previousMonth, 'MMM yyyy'),
    current,
    previous,
    delta,
  }
}

export function filterAndSortTransactions(transactions, filters) {
  const query = filters.query.trim().toLowerCase()
  const filtered = transactions.filter((t) => {
    const matchesType = filters.type === 'all' ? true : t.type === filters.type
    const matchesQuery =
      query.length === 0
        ? true
        : `${t.title} ${t.category}`.toLowerCase().includes(query)
    return matchesType && matchesQuery
  })

  const sorted = [...filtered].sort((a, b) => {
    if (filters.sortBy === 'date') {
      const diff = parseDate(a.date).getTime() - parseDate(b.date).getTime()
      return filters.sortDir === 'asc' ? diff : -diff
    }

    const diff = a.amount - b.amount
    return filters.sortDir === 'asc' ? diff : -diff
  })

  return sorted
}

export function normalizeTransactionAmountForType(amount, type) {
  // Amounts are stored as positive numbers; type controls the sign conceptually.
  return type === 'income' ? Math.abs(amount) : Math.abs(amount)
}

