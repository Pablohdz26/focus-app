import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { format, parseISO } from 'date-fns'
import type { BiometricEntry } from '../../types'

interface Props {
  entries: BiometricEntry[]
}

export function BodyFatChart({ entries }: Props) {
  const data = useMemo(() => {
    return entries
      .filter(e => e.body_fat != null)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(e => ({
        date: format(parseISO(e.date), 'dd/MM'),
        bf: e.body_fat,
      }))
  }, [entries])

  if (data.length === 0) return null

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
        <XAxis dataKey="date" tick={{ fill: '#71717a', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: '#71717a', fontSize: 11 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#27272a', border: '1px solid #3f3f46', borderRadius: 12 }}
          itemStyle={{ fontSize: 12 }}
          labelStyle={{ color: '#a1a1aa', fontSize: 12 }}
        />
        <Line
          type="monotone"
          dataKey="bf"
          name="% Grasa"
          stroke="#f43f5e"
          strokeWidth={2}
          dot={{ fill: '#f43f5e', r: 3 }}
          connectNulls
          unit="%"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
