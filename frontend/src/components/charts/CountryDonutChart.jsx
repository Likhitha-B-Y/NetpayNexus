import React from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from 'recharts'
import { useApp } from '@/context/AppContext'
import { calcNet, formatINR } from '@/utils/payroll'

const COLORS = {
  India: '#10b981',
  USA:   '#f59e0b',
  UK:    '#5b8af0',
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="bg-dark-600 border border-dark-400 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs font-bold text-dark-300 mb-1 font-display">{name}</p>
      <p className="text-sm font-bold text-dark-50">{formatINR(value)}</p>
    </div>
  )
}

export function CountryDonutChart() {
  const { employees } = useApp()

  const countryTotals = employees.reduce((acc, emp) => {
    acc[emp.country] = (acc[emp.country] ?? 0) + calcNet(emp)
    return acc
  }, {})

  const data = Object.entries(countryTotals).map(([name, value]) => ({ name, value }))
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={72}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map(entry => (
              <Cell key={entry.name} fill={COLORS[entry.name] ?? '#7c5cfc'} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="space-y-2 mt-2">
        {data.map(({ name, value }) => (
          <div key={name} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-dark-200">
              <span
                className="inline-block w-2 h-2 rounded-sm flex-shrink-0"
                style={{ background: COLORS[name] ?? '#7c5cfc' }}
              />
              {name}
            </span>
            <span className="text-dark-300">{formatINR(value)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
