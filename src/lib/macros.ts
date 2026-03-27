import type { Goal, MacroTargets } from '../types'

const SPLITS: Record<Goal, { protein: number; carbs: number; fats: number }> = {
  deficit:     { protein: 0.35, carbs: 0.40, fats: 0.25 },
  maintenance: { protein: 0.30, carbs: 0.45, fats: 0.25 },
  surplus:     { protein: 0.25, carbs: 0.50, fats: 0.25 },
}

export function calculateMacros(targetCalories: number, goal: Goal): MacroTargets {
  const split = SPLITS[goal]
  const protein = Math.round((targetCalories * split.protein) / 4)
  const fats    = Math.round((targetCalories * split.fats)    / 9)
  const carbs   = Math.round((targetCalories * split.carbs)   / 4)
  return { protein, carbs, fats }
}
