import React from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts'

// Mock week-by-week attendance for chart
const WEEKLY = [
  { week: 'W1', present: 5, absent: 0 },
  { week: 'W2', present: 5, absent: 0 },
  { week: 'W3', present: 4, absent: 1 },
  { week: 'W4', present: 4, absent: 1 },
  { week: 'W5', present: 2, absent: 0 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-600 border border-dark-400 rounded-xl px-4 py-3 shadow-2xl text-xs">
      <p className="font-bold text-dark-300 mb-1 font-display">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value} days
        </p>
      ))}
    </div>
  )
}

export function AttendanceLineChart({ data = WEEKLY }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="absentGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'Syne, sans-serif' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={24}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="present"
          name="Present"
          stroke="#10b981"
          strokeWidth={2}
          fill="url(#presentGrad)"
          dot={{ fill: '#10b981', strokeWidth: 0, r: 4 }}
        />
        <Area
          type="monotone"
          dataKey="absent"
          name="Absent"
          stroke="#ef4444"
          strokeWidth={2}
          fill="url(#absentGrad)"
          dot={{ fill: '#ef4444', strokeWidth: 0, r: 4 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
