import { useEffect, useMemo, useState } from 'react'

export function TransactionForm({
  initial,
  onSubmit,
  onCancel,
}) {
  const initialType = initial?.type ?? 'expense'

  const [title, setTitle] = useState(initial?.title ?? '')
  const [amount, setAmount] = useState(Number(initial?.amount ?? 0))
  const [category, setCategory] = useState(initial?.category ?? '')
  const [type, setType] = useState(initialType)
  const [date, setDate] = useState(initial?.date ?? new Date().toISOString().slice(0, 10))

  useEffect(() => {
    setTitle(initial?.title ?? '')
    setAmount(Number(initial?.amount ?? 0))
    setCategory(initial?.category ?? '')
    setType(initial?.type ?? 'expense')
    setDate(initial?.date ?? new Date().toISOString().slice(0, 10))
  }, [initial])

  const isValid = useMemo(() => {
    return (
      title.trim().length > 0 &&
      category.trim().length > 0 &&
      Number.isFinite(amount) &&
      amount > 0 &&
      date.trim().length > 0
    )
  }, [title, category, amount, date])

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (!isValid) return
        onSubmit({
          title: title.trim(),
          amount: Math.round(amount),
          category: category.trim(),
          type,
          date,
        })
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
            placeholder="e.g. Rent"
            required
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Amount</span>
          <input
            type="number"
            value={Number.isFinite(amount) ? amount : 0}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
            placeholder="e.g. 250"
            min={0}
            step={1}
            required
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Category</span>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
            placeholder="e.g. Groceries"
            required
          />
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Type</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="space-y-1 sm:col-span-2">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
            required
          />
        </label>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!isValid}
          className={`rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm transition ${
            isValid ? 'bg-cyan-600 hover:bg-cyan-500' : 'cursor-not-allowed bg-cyan-700/60'
          }`}
        >
          Save
        </button>
      </div>
    </form>
  )
}

