import { useMemo } from 'react'
import { computeStreak, daysSinceLastEntry } from '../lib/streak'
import type { BiometricEntry } from '../types'

export function useStreak(entries: BiometricEntry[]) {
  const streak = useMemo(() => computeStreak(entries), [entries])
  const daysSince = useMemo(() => daysSinceLastEntry(entries), [entries])
  return { streak, daysSince }
}
