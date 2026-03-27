import type { BiometricEntry, Measurements } from '../../types'

const SITES: { key: keyof Measurements; label: string }[] = [
  { key: 'chest',  label: 'Pecho' },
  { key: 'waist',  label: 'Cintura' },
  { key: 'hips',   label: 'Caderas' },
  { key: 'arms',   label: 'Brazos' },
  { key: 'thighs', label: 'Muslos' },
]

interface Props {
  entries: BiometricEntry[]
}

export function MeasurementsTable({ entries }: Props) {
  const sorted = [...entries]
    .filter(e => e.measurements)
    .sort((a, b) => b.date.localeCompare(a.date))

  if (sorted.length === 0) return null

  const latest = sorted[0]
  const previous = sorted[1]

  return (
    <div className="grid grid-cols-2 gap-2">
      {SITES.map(({ key, label }) => {
        const curr = latest.measurements?.[key]
        const prev = previous?.measurements?.[key]
        if (curr == null) return null
        const delta = prev != null ? curr - prev : null
        return (
          <div key={key} className="bg-zinc-800 rounded-xl p-3">
            <p className="text-xs text-zinc-500 mb-1">{label}</p>
            <p className="text-lg font-bold text-white">{curr} <span className="text-sm font-normal text-zinc-400">cm</span></p>
            {delta != null && (
              <p className={`text-xs font-medium ${delta < 0 ? 'text-accent' : delta > 0 ? 'text-danger' : 'text-zinc-500'}`}>
                {delta > 0 ? '+' : ''}{delta.toFixed(1)} cm
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
