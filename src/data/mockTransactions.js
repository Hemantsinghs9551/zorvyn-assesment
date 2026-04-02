function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

function toISODate(d) {
  const y = d.getFullYear()
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${day}`
}

function safeId(i) {
  // crypto.randomUUID is not guaranteed in all environments.
  const rnd = Math.random().toString(16).slice(2)
  return `tx_${i}_${rnd}`
}

const incomeCategories = [
  'Salary',
  'Freelance',
  'Investments',
  'Bonus',
  'Interest',
]

const expenseCategories = [
  'Rent',
  'Utilities',
  'Groceries',
  'Dining',
  'Transport',
  'Shopping',
  'Subscriptions',
  'Entertainment',
  'Health',
  'Travel',
  'Education',
  'Fees',
  'Gifts',
]

const titleByCategory = {
  Salary: ['Monthly Salary', 'Salary Payment', 'Payroll Deposit'],
  Freelance: ['Freelance Project', 'Client Invoice', 'Consulting Income'],
  Investments: ['Dividend Payout', 'ETF Dividend', 'Investment Return'],
  Bonus: ['Performance Bonus', 'Team Bonus', 'Quarterly Bonus'],
  Interest: ['Savings Interest', 'Bank Interest', 'Interest Income'],

  Rent: ['Monthly Rent', 'Rent Payment'],
  Utilities: ['Electric & Water', 'Internet Bill', 'Utilities Payment'],
  Groceries: ['Supermarket Groceries', 'Groceries Run', 'Weekly Groceries'],
  Dining: ['Restaurant', 'Coffee & Snacks', 'Dining Out'],
  Transport: ['Fuel', 'Metro/Bus Pass', 'Ride Share'],
  Shopping: ['Online Shopping', 'Retail Purchase', 'Home Supplies'],
  Subscriptions: ['Streaming Subscription', 'Software Plan', 'App Subscription'],
  Entertainment: ['Movies & Events', 'Concert Tickets', 'Entertainment'],
  Health: ['Pharmacy', 'Doctor Visit', 'Health Expenses'],
  Travel: ['Trip Expenses', 'Hotel Booking', 'Travel Spending'],
  Education: ['Courses', 'Books', 'Learning Materials'],
  Fees: ['Bank Fees', 'Service Fees', 'Processing Fee'],
  Gifts: ['Gift Purchase', 'Donations', 'Celebration Gift'],
}

function pick(arr, r) {
  return arr[Math.floor(clamp(r, 0, 0.999999) * arr.length)]
}

export function generateMockTransactions(count = 60) {
  const now = new Date()
  const start = new Date(now)
  start.setDate(start.getDate() - 210) // ~7 months window

  const rand = mulberry32(42)

  const txs = []
  for (let i = 0; i < count; i++) {
    const type = rand() > 0.38 ? 'expense' : 'income'
    const category =
      type === 'income'
        ? pick(incomeCategories, rand())
        : pick(expenseCategories, rand())

    const titleOptions = titleByCategory[String(category)] ?? [String(category)]
    const title = pick(titleOptions, rand())

    const amount =
      type === 'income'
        ? Math.round(450 + rand() * 4200)
        : Math.round(8 + rand() * 360)

    // Spread dates across the window.
    const daysRange = Math.max(30, Math.floor((now.getTime() - start.getTime()) / (86400000)))
    const dayOffset = Math.floor(rand() * daysRange)

    const d = new Date(start)
    d.setDate(start.getDate() + dayOffset)

    txs.push({
      id: safeId(i),
      title,
      amount,
      category: String(category),
      type,
      date: toISODate(d),
    })
  }

  // Ensure a stable-ish visual order by date then title.
  txs.sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : a.date.localeCompare(b.date)))

  return txs
}

