import React, { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { PAYROLL_HISTORY } from '@/data/mockData'

const formatMonthLabel = (month = '') => month.replace('_', ' ')

export function normalizePayrollTrend(data = []) {
  const source = Array.isArray(data) && data.length ? data : PAYROLL_HISTORY

  const monthlyTotals = source.reduce((acc, row) => {
    const month = row.month || row.period || 'Unknown'
    const value = Number(
      row.total ??
      row.netSalary ??
      row.net ??
      row.amount ??
      0,
    )

    if (!Number.isFinite(value)) return acc
    acc[month] = (acc[month] || 0) + value
    return acc
  }, {})

  return Object.entries(monthlyTotals).map(([month, total]) => ({
    month,
    label: formatMonthLabel(month),
    total: Math.round(total),
  }))
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-600 border border-dark-400 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs font-bold text-dark-300 mb-1 font-display">{label}</p>
      <p className="text-sm font-bold text-dark-50">
        ₹{Number(payload[0].value).toLocaleString('en-IN')}
      </p>
    </div>
  )
}

export function PayrollTrendChart({ data = PAYROLL_HISTORY }) {
  const chartData = useMemo(() => normalizePayrollTrend(data), [data])
  const max = chartData.length ? Math.max(...chartData.map(d => d.total)) : 0

  if (!chartData.length) {
    return (
      <div className="h-[210px] flex items-center justify-center text-sm text-dark-300">
        No payroll history available yet
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={210}>
      <BarChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'Syne, sans-serif' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
          width={50}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)', radius: 8 }} />
        <Bar dataKey="total" radius={[6, 6, 0, 0]} maxBarSize={48}>
          {chartData.map((entry, i) => (
            <Cell
              key={`${entry.month}-${i}`}
              fill={entry.total === max
                ? 'url(#barGradientActive)'
                : 'rgba(124,92,252,0.5)'}
            />
          ))}
        </Bar>
        <defs>
          <linearGradient id="barGradientActive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#7c5cfc" />
            <stop offset="100%" stopColor="#5b8af0" />
          </linearGradient>
        </defs>
      </BarChart>
    </ResponsiveContainer>
  )
}
