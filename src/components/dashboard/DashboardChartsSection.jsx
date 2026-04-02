import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { formatMoney } from '../../utils/finance'
import { ChartContainer } from '../charts/ChartContainer'

const pieColors = ['#06b6d4', '#22c55e', '#f97316', '#3b82f6', '#a855f7', '#ef4444', '#f59e0b']

export function DashboardChartsSection({ balanceSeries, spendingByCategory }) {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <ChartContainer title="Balance Over Time" subtitle="Cumulative monthly balance">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={balanceSeries} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <XAxis dataKey="month" stroke="currentColor" tick={{ fontSize: 12 }} />
            <YAxis stroke="currentColor" tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => formatMoney(Number(value))} labelFormatter={(label) => `Month: ${label}`} />
            <Line type="monotone" dataKey="balance" name="Balance" stroke="#06b6d4" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>

      <ChartContainer title="Spending Breakdown" subtitle="Top expense categories">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              formatter={(value) => formatMoney(Number(value))}
              contentStyle={{
                borderRadius: 12,
              }}
            />
            <Pie
              data={spendingByCategory}
              dataKey="value"
              nameKey="category"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={2}
              label={false}
            >
              {spendingByCategory.map((entry, index) => (
                <Cell key={entry.category} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
    </section>
  )
}
