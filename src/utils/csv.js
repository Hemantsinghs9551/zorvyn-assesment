function csvEscape(value) {
  const needsQuotes = /[",\n]/.test(value)
  const escaped = value.replace(/"/g, '""')
  return needsQuotes ? `"${escaped}"` : escaped
}

export function exportTransactionsAsCSV(transactions, filename = 'transactions.csv') {
  const header = ['date', 'title', 'category', 'type', 'amount']

  const rows = transactions.map((t) => [
    t.date,
    t.title,
    t.category,
    t.type,
    String(t.amount),
  ])

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => csvEscape(String(cell))).join(','))
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

