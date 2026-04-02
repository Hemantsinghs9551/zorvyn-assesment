export function Card({
  title,
  subtitle,
  children,
  className = '',
}) {
  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      {(title || subtitle) && (
        <div className="mb-3">
          {title && <div className="text-sm font-semibold">{title}</div>}
          {subtitle && <div className="text-xs text-slate-600 dark:text-slate-400">{subtitle}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

