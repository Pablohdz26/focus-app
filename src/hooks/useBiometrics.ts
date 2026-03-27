import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { addEntry, getEntries, deleteEntry } from '../db/biometrics'
import { getUserId } from './useProfile'
import type { BiometricEntry, Measurements } from '../types'

interface NewEntryData {
  date: string
  weight?: number
  body_fat?: number
  measurements?: Measurements
  photo?: string
  notes?: string
}

interface UseBiometricsReturn {
  entries: BiometricEntry[]
  isLoading: boolean
  add: (data: NewEntryData) => Promise<void>
  remove: (id: string) => Promise<void>
  latestWeight: number | undefined
}

export function useBiometrics(): UseBiometricsReturn {
  const [entries, setEntries] = useState<BiometricEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const userId = getUserId()

  useEffect(() => {
    getEntries(userId).then(e => {
      setEntries(e)
      setIsLoading(false)
    })
  }, [userId])

  const add = useCallback(
    async (data: NewEntryData) => {
      const entry: BiometricEntry = {
        id: uuidv4(),
        user_id: userId,
        created_at: new Date().toISOString(),
        ...data,
      }
      await addEntry(entry)
      setEntries(prev => [entry, ...prev].sort((a, b) => b.date.localeCompare(a.date)))
    },
    [userId],
  )

  const remove = useCallback(async (id: string) => {
    await deleteEntry(id)
    setEntries(prev => prev.filter(e => e.id !== id))
  }, [])

  const latestWeight = entries.find(e => e.weight != null)?.weight

  return { entries, isLoading, add, remove, latestWeight }
}
