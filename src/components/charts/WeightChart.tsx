import { useMemo } from 'react'
import {
  ComposedChart, Area, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts'
import { computeWeightSeries } from '../../lib/smoothing'
import type { BiometricEntry } from '../../types'

interface Props {
  entries: BiometricEntry[]
  period?: number
}

export function WeightChart({ entries, period }: Props) {
  const data = useMemo(() => {
    const series = computeWeightSeries(entries)
    if (period) return series.slice(-period)
    return series
  }, [entries, period])

  if (data.length === 0) return null

  const weights = data.flatMap(d => [d.raw, d.avg]).filter((v): v is number => v !== null)
  const minY = Math.floor(Math.min(...weights)) - 1
  const maxY = Math.ceil(Math.max(...weights)) + 1

  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
        <XAxis
          dataKey="date"
          tick={{ fill: '#71717a', fontSize: 11 }}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          domain={[minY, maxY]}
          tick={{ fill: '#71717a', fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{ background: '#27272a', border: '1px solid #3f3f46', borderRadius: 12 }}
          labelStyle={{ color: '#a1a1aa', fontSize: 12 }}
          itemStyle={{ fontSize: 12 }}
        />
        <Area
          type="monotone"
          dataKey="raw"
          name="Peso"
          stroke="#6366f1"
          strokeWidth={1.5}
          fill="#6366f1"
          fillOpacity={0.08}
          dot={false}
          connectNulls={false}
          unit=" kg"
        />
        <Line
          type="monotone"
          dataKey="avg"
          name="Tendencia"
          stroke="#34d399"
          strokeWidth={2}
          dot={false}
          connectNulls
          unit=" kg"
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
