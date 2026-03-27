import type { Sex, ActivityLevel, Goal } from '../types'
import { ACTIVITY_MULTIPLIERS } from '../constants/activity'
import { GOAL_OFFSETS } from '../constants/goals'

export function calculateBMR(weight: number, height: number, age: number, sex: Sex): number {
  const base = 10 * weight + 6.25 * height - 5 * age
  return sex === 'male' ? base + 5 : base - 161
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel])
}

export function calculateTargetCalories(tdee: number, goal: Goal): number {
  return tdee + GOAL_OFFSETS[goal]
}
