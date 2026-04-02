export function EmptyState({
  title,
  description,
  action,
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</div>
      {description && <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

