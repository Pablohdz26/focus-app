import type { Goal } from '../types'

export const GOAL_OFFSETS: Record<Goal, number> = {
  deficit: -500,
  maintenance: 0,
  surplus: 300,
}

export const GOAL_LABELS: Record<Goal, string> = {
  deficit: 'Déficit',
  maintenance: 'Mantenimiento',
  surplus: 'Superávit',
}

export const GOAL_DESCRIPTIONS: Record<Goal, string> = {
  deficit: 'Perder grasa (-500 kcal)',
  maintenance: 'Mantener peso (0 kcal)',
  surplus: 'Ganar músculo (+300 kcal)',
}
