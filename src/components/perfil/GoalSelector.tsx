import { GOAL_LABELS, GOAL_DESCRIPTIONS } from '../../constants/goals'
import type { Goal } from '../../types'

interface Props {
  value: Goal
  onChange: (v: Goal) => void
}

const GOALS: { id: Goal; emoji: string }[] = [
  { id: 'deficit',     emoji: '🔥' },
  { id: 'maintenance', emoji: '⚖️' },
  { id: 'surplus',     emoji: '💪' },
]

export function GoalSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {GOALS.map(({ id, emoji }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`flex flex-col items-center p-3 rounded-xl border transition-colors ${
            value === id
              ? 'border-primary bg-primary/10'
              : 'border-border bg-zinc-800 hover:border-zinc-500'
          }`}
        >
          <span className="text-2xl mb-1">{emoji}</span>
          <p className="text-xs font-semibold text-white text-center">{GOAL_LABELS[id]}</p>
          <p className="text-[10px] text-zinc-500 text-center mt-0.5">{GOAL_DESCRIPTIONS[id]}</p>
        </button>
      ))}
    </div>
  )
}
