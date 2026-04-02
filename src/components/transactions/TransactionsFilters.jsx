export function TransactionsFilters({ filters, onChangeFilters, filteredCount, totalCount }) {
  return (
    <div className="mb-4 grid gap-3 md:grid-cols-12 md:items-end">
      <div className="md:col-span-5">
        <span className="mb-1 block text-xs font-medium text-transparent select-none">Search</span>
        <input
          value={filters.query}
          onChange={(e) => onChangeFilters({ query: e.target.value })}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
          placeholder="Search by title or category..."
        />
      </div>

      <label className="md:col-span-2">
        <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Type</span>
        <select
          value={filters.type}
          onChange={(e) => onChangeFilters({ type: e.target.value })}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>

      <label className="md:col-span-3">
        <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Sort</span>
        <div className="flex items-center gap-2">
          <select
            value={filters.sortBy}
            onChange={(e) => onChangeFilters({ sortBy: e.target.value })}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
          </select>
          <select
            value={filters.sortDir}
            onChange={(e) => onChangeFilters({ sortDir: e.target.value })}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
            aria-label="Sort direction"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>
      </label>

      <div className="md:col-span-2 flex items-end justify-start md:justify-end">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filteredCount}</span> of{' '}
          <span className="font-semibold text-slate-700 dark:text-slate-200">{totalCount}</span>
        </div>
      </div>

    </div>
  )
}
