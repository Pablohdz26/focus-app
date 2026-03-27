import { Card } from '../ui/Card'
import type { MacroTargets } from '../../types'

interface Props {
  tdee: number
  targetCalories: number
  targetMacros: MacroTargets
  hasWeight: boolean
}

export function TDEESummary({ tdee, targetCalories, targetMacros, hasWeight }: Props) {
  if (!hasWeight) {
    return (
      <Card>
        <p className="text-sm text-zinc-400 text-center">
          Registra tu primer peso en la pestaña <strong className="text-white">Progreso</strong> para calcular tu TDEE.
        </p>
      </Card>
    )
  }

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs text-zinc-500">TDEE estimado</p>
          <p className="text-2xl font-bold text-white">{tdee} <span className="text-sm font-normal text-zinc-400">kcal/día</span></p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500">Objetivo</p>
          <p className="text-2xl font-bold text-primary">{targetCalories} <span className="text-sm font-normal text-zinc-400">kcal</span></p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-zinc-800 rounded-xl p-3 text-center">
          <p className="text-xs text-zinc-500 mb-1">Proteína</p>
          <p className="text-lg font-bold text-white">{targetMacros.protein}<span className="text-xs text-zinc-400">g</span></p>
        </div>
        <div className="bg-zinc-800 rounded-xl p-3 text-center">
          <p className="text-xs text-zinc-500 mb-1">Carbos</p>
          <p className="text-lg font-bold text-white">{targetMacros.carbs}<span className="text-xs text-zinc-400">g</span></p>
        </div>
        <div className="bg-zinc-800 rounded-xl p-3 text-center">
          <p className="text-xs text-zinc-500 mb-1">Grasas</p>
          <p className="text-lg font-bold text-white">{targetMacros.fats}<span className="text-xs text-zinc-400">g</span></p>
        </div>
      </div>
    </Card>
  )
}
