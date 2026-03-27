export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
export type Goal = 'deficit' | 'maintenance' | 'surplus'
export type Sex = 'male' | 'female'
export type AppTab = 'hoy' | 'progreso' | 'camara' | 'perfil'

export interface MacroTargets {
  protein: number
  carbs: number
  fats: number
}

export interface UserProfile {
  user_id: string
  name: string
  age: number
  height: number
  sex: Sex
  activity_level: ActivityLevel
  goal: Goal
  tdee: number
  target_calories: number
  target_macros: MacroTargets
  created_at: string
  updated_at: string
}

export interface Measurements {
  chest?: number
  waist?: number
  hips?: number
  arms?: number
  thighs?: number
}

export interface BiometricEntry {
  id: string
  user_id: string
  date: string
  weight?: number
  body_fat?: number
  measurements?: Measurements
  photo?: string
  notes?: string
  created_at: string
}

export interface ChartPoint {
  date: string
  raw: number | null
  avg: number | null
}
