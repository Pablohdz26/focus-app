import { getDB } from './client'
import { STORE_PROFILES } from '../constants/db'
import type { UserProfile } from '../types'

export async function getProfile(userId: string): Promise<UserProfile | undefined> {
  const db = await getDB()
  return db.get(STORE_PROFILES, userId)
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  const db = await getDB()
  await db.put(STORE_PROFILES, profile)
}
