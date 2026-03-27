import { ACTIVITY_LABELS, ACTIVITY_DESCRIPTIONS } from '../../constants/activity'
import type { ActivityLevel } from '../../types'

interface Props {
  value: ActivityLevel
  onChange: (v: ActivityLevel) => void
}

const LEVELS: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'very_active']

export function ActivitySelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      {LEVELS.map(level => (
        <button
          key={level}
          type="button"
          onClick={() => onChange(level)}
          className={`text-left p-3 rounded-xl border transition-colors ${
            value === level
              ? 'border-primary bg-primary/10'
              : 'border-border bg-zinc-800 hover:border-zinc-500'
          }`}
        >
          <p className="text-sm font-semibold text-white">{ACTIVITY_LABELS[level]}</p>
          <p className="text-xs text-zinc-500 mt-0.5">{ACTIVITY_DESCRIPTIONS[level]}</p>
        </button>
      ))}
    </div>
  )
}
