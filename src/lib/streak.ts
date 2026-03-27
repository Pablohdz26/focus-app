import { parseISO, differenceInDays, format, subDays } from 'date-fns'
import type { BiometricEntry } from '../types'

export function computeStreak(entries: BiometricEntry[]): number {
  if (entries.length === 0) return 0

  const dateSet = new Set(entries.map(e => e.date))
  const today = new Date()
  let streak = 0
  let tolerance = 1
  let i = 0

  while (tolerance >= 0) {
    const d = format(subDays(today, i), 'yyyy-MM-dd')
    if (dateSet.has(d)) {
      streak++
    } else {
      if (streak === 0 && i === 0) {
        // Today not logged yet — start checking from yesterday
      } else {
        tolerance--
        if (tolerance < 0) break
      }
    }
    i++
    // Safety: don't look back more than 365 days
    if (i > 365) break
  }

  return streak
}

export function daysSinceLastEntry(entries: BiometricEntry[]): number | null {
  if (entries.length === 0) return null
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))
  return differenceInDays(new Date(), parseISO(sorted[0].date))
}
