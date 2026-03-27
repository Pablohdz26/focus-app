import type { ActivityLevel } from '../types'

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
}

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentario',
  light: 'Ligero',
  moderate: 'Moderado',
  active: 'Activo',
  very_active: 'Muy activo',
}

export const ACTIVITY_DESCRIPTIONS: Record<ActivityLevel, string> = {
  sedentary: 'Sin ejercicio o escritorio todo el día',
  light: 'Ejercicio ligero 1–3 días/semana',
  moderate: 'Ejercicio moderado 3–5 días/semana',
  active: 'Ejercicio intenso 6–7 días/semana',
  very_active: 'Atleta o trabajo físico muy duro',
}
