export function Table({
  caption,
  children,
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {caption && <div className="px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200">{caption}</div>}
      <table className="min-w-full border-collapse text-sm">
        {children}
      </table>
    </div>
  )
}

export function TableHead({ children }) {
  return <thead className="bg-slate-50 dark:bg-slate-950">{children}</thead>
}

export function TableRow({ children }) {
  return <tr className="border-t border-slate-200 dark:border-slate-800">{children}</tr>
}

export function TableCell({
  children,
  className = '',
  align = 'left',
}) {
  return (
    <td className={`px-4 py-3 ${align === 'right' ? 'text-right' : ''} ${className}`.trim()}>{children}</td>
  )
}

export function TableHeaderCell({
  children,
  className = '',
  align = 'left',
}) {
  return (
    <th
      scope="col"
      className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 ${
        align === 'right' ? 'text-right' : ''
      } ${className}`}
    >
      {children}
    </th>
  )
}

