import { getDB } from './client'
import { STORE_BIOMETRICS } from '../constants/db'
import type { BiometricEntry } from '../types'

export async function addEntry(entry: BiometricEntry): Promise<void> {
  const db = await getDB()
  await db.put(STORE_BIOMETRICS, entry)
}

export async function getEntries(userId: string): Promise<BiometricEntry[]> {
  const db = await getDB()
  const all = await db.getAllFromIndex(STORE_BIOMETRICS, 'by_user', userId)
  return all.sort((a, b) => b.date.localeCompare(a.date))
}

export async function deleteEntry(id: string): Promise<void> {
  const db = await getDB()
  await db.delete(STORE_BIOMETRICS, id)
}
