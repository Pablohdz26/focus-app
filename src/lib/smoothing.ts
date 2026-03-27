import { format, addDays, parseISO, differenceInDays } from 'date-fns'
import type { BiometricEntry, ChartPoint } from '../types'

export function computeWeightSeries(entries: BiometricEntry[], windowDays = 7): ChartPoint[] {
  const withWeight = entries.filter(e => e.weight != null)
  if (withWeight.length === 0) return []

  // Build date→weight map (average if multiple entries same day)
  const dateMap = new Map<string, number[]>()
  for (const e of withWeight) {
    const arr = dateMap.get(e.date) ?? []
    arr.push(e.weight!)
    dateMap.set(e.date, arr)
  }
  const averaged = new Map<string, number>()
  for (const [date, vals] of dateMap) {
    averaged.set(date, vals.reduce((s, v) => s + v, 0) / vals.length)
  }

  // Continuous date range from first entry to today
  const sortedDates = [...averaged.keys()].sort()
  const start = parseISO(sortedDates[0])
  const end = new Date()
  const totalDays = differenceInDays(end, start) + 1

  const days: { date: string; raw: number | null }[] = []
  for (let i = 0; i < totalDays; i++) {
    const d = format(addDays(start, i), 'yyyy-MM-dd')
    days.push({ date: d, raw: averaged.get(d) ?? null })
  }

  // Rolling window average
  return days.map((day, i) => {
    const window = days.slice(Math.max(0, i - windowDays + 1), i + 1)
    const vals = window.map(d => d.raw).filter((v): v is number => v !== null)
    const avg = vals.length > 0 ? Math.round((vals.reduce((s, v) => s + v, 0) / vals.length) * 10) / 10 : null
    return { date: format(parseISO(day.date), 'dd/MM'), raw: day.raw, avg }
  })
}
