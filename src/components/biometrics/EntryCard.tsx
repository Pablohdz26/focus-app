import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import type { BiometricEntry } from '../../types'

interface Props {
  entry: BiometricEntry
  onDelete: (id: string) => void
}

export function EntryCard({ entry, onDelete }: Props) {
  const dateLabel = format(parseISO(entry.date), "d 'de' MMMM yyyy", { locale: es })

  return (
    <div className="bg-card border border-border rounded-2xl p-4 flex gap-3">
      {entry.photo && (
        <img
          src={entry.photo}
          alt="foto"
          className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
        />
      )}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-zinc-500 mb-1">{dateLabel}</p>
        <div className="flex flex-wrap gap-3">
          {entry.weight != null && (
            <div>
              <p className="text-xl font-bold text-white">{entry.weight} <span className="text-sm text-zinc-400 font-normal">kg</span></p>
            </div>
          )}
          {entry.body_fat != null && (
            <div>
              <p className="text-xl font-bold text-white">{entry.body_fat}<span className="text-sm text-zinc-400 font-normal">% grasa</span></p>
            </div>
          )}
        </div>
        {entry.notes && <p className="text-xs text-zinc-500 mt-1 truncate">{entry.notes}</p>}
      </div>
      <button
        onClick={() => onDelete(entry.id)}
        className="text-zinc-600 hover:text-danger transition-colors text-lg self-start"
      >
        🗑
      </button>
    </div>
  )
}
