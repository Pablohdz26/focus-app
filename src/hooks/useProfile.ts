import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getProfile, saveProfile } from '../db/profiles'
import { calculateBMR, calculateTDEE, calculateTargetCalories } from '../lib/tdee'
import { calculateMacros } from '../lib/macros'
import { USER_ID_KEY } from '../constants/db'
import type { UserProfile, MacroTargets } from '../types'

export function getUserId(): string {
  let id = localStorage.getItem(USER_ID_KEY)
  if (!id) {
    id = uuidv4()
    localStorage.setItem(USER_ID_KEY, id)
  }
  return id
}

interface UseProfileReturn {
  profile: UserProfile | null
  isLoading: boolean
  tdee: number
  targetCalories: number
  targetMacros: MacroTargets
  updateProfile: (updates: Partial<UserProfile>, currentWeight?: number) => Promise<void>
}

export function useProfile(currentWeight?: number): UseProfileReturn {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const userId = getUserId()

  useEffect(() => {
    getProfile(userId).then(p => {
      setProfile(p ?? null)
      setIsLoading(false)
    })
  }, [userId])

  const weight = currentWeight ?? profile?.tdee ?? 0

  const tdee = profile
    ? calculateTDEE(
        calculateBMR(weight || 70, profile.height, profile.age, profile.sex),
        profile.activity_level,
      )
    : 0

  const targetCalories = profile ? calculateTargetCalories(tdee, profile.goal) : 0
  const targetMacros = profile ? calculateMacros(targetCalories, profile.goal) : { protein: 0, carbs: 0, fats: 0 }

  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>, latestWeight?: number) => {
      const now = new Date().toISOString()
      const w = latestWeight ?? currentWeight ?? 70
      const base: UserProfile = {
        user_id: userId,
        name: '',
        age: 25,
        height: 170,
        sex: 'male',
        activity_level: 'moderate',
        goal: 'maintenance',
        tdee: 0,
        target_calories: 0,
        target_macros: { protein: 0, carbs: 0, fats: 0 },
        created_at: now,
        updated_at: now,
        ...profile,
        ...updates,
      }
      const newTdee = calculateTDEE(
        calculateBMR(w, base.height, base.age, base.sex),
        base.activity_level,
      )
      const newTargetCal = calculateTargetCalories(newTdee, base.goal)
      const updated: UserProfile = {
        ...base,
        tdee: newTdee,
        target_calories: newTargetCal,
        target_macros: calculateMacros(newTargetCal, base.goal),
        updated_at: now,
      }
      await saveProfile(updated)
      setProfile(updated)
    },
    [profile, userId, currentWeight],
  )

  return { profile, isLoading, tdee, targetCalories, targetMacros, updateProfile }
}
