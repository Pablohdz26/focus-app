import { useState } from 'react'
import { Input } from '../ui/Input'
import type { Measurements } from '../../types'

interface Props {
  value: Measurements
  onChange: (m: Measurements) => void
}

const SITES: { key: keyof Measurements; label: string }[] = [
  { key: 'chest',  label: 'Pecho' },
  { key: 'waist',  label: 'Cintura' },
  { key: 'hips',   label: 'Caderas' },
  { key: 'arms',   label: 'Brazos' },
  { key: 'thighs', label: 'Muslos' },
]

export function MeasurementFields({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="text-sm text-primary flex items-center gap-1 mb-2"
      >
        <span>{open ? '▲' : '▼'}</span>
        Medidas corporales (opcional)
      </button>
      {open && (
        <div className="grid grid-cols-2 gap-3">
          {SITES.map(({ key, label }) => (
            <Input
              key={key}
              label={label}
              type="number"
              step="0.1"
              min="0"
              unit="cm"
              value={value[key] ?? ''}
              onChange={e => onChange({ ...value, [key]: e.target.value ? Number(e.target.value) : undefined })}
            />
          ))}
        </div>
      )}
    </div>
  )
}
