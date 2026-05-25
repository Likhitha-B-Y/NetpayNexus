import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { calcNet, formatINR } from '@/utils/payroll'
import { useApp } from '@/context/AppContext'

const PALETTE = [
  '#7c5cfc', '#5b8af0', '#38bdf8',
  '#10b981', '#f59e0b', '#ef4444',
]

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-600 border border-dark-400 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs font-bold text-dark-300 mb-1 font-display">{payload[0].payload.name}</p>
      <p className="text-sm font-bold text-dark-50">{formatINR(payload[0].value)}</p>
    </div>
  )
}

export function NetPayBarChart() {
  const { employees } = useApp()

  const data = [...employees]
    .sort((a, b) => calcNet(b) - calcNet(a))
    .map(emp => ({
      name:   emp.name.split(' ')[0],
      netPay: calcNet(emp),
    }))

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'Syne, sans-serif' }}
          axisLine={false}
          tickLine={false}
          width={60}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar dataKey="netPay" radius={[0, 6, 6, 0]} maxBarSize={28}>
          {data.map((_, i) => (
            <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
