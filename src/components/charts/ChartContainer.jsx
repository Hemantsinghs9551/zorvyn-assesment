import { Card } from '../common/Card'

export function ChartContainer({
  title,
  subtitle,
  children,
  className = '',
}) {
  return (
    <Card title={title} subtitle={subtitle} className={className}>
      <div className="h-72 w-full sm:h-80 lg:h-96">{children}</div>
    </Card>
  )
}

