import { useState } from 'react'
import { format } from 'date-fns'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { MeasurementFields } from './MeasurementFields'
import { PhotoUpload } from './PhotoUpload'
import type { Measurements } from '../../types'

interface Props {
  onSave: (data: {
    date: string
    weight?: number
    body_fat?: number
    measurements?: Measurements
    photo?: string
    notes?: string
  }) => Promise<void>
  onClose: () => void
}

export function EntryForm({ onSave, onClose }: Props) {
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [weight, setWeight] = useState('')
  const [bodyFat, setBodyFat] = useState('')
  const [measurements, setMeasurements] = useState<Measurements>({})
  const [photo, setPhoto] = useState<string | undefined>()
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!weight && !bodyFat) return
    setSaving(true)
    await onSave({
      date,
      weight: weight ? Number(weight) : undefined,
      body_fat: bodyFat ? Number(bodyFat) : undefined,
      measurements: Object.keys(measurements).length > 0 ? measurements : undefined,
      photo,
      notes: notes || undefined,
    })
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40"
        onClick={onClose}
      />
      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-3xl border-t border-border p-5 max-h-[90vh] overflow-y-auto">
        <div className="w-10 h-1 bg-zinc-600 rounded-full mx-auto mb-5" />
        <h2 className="text-lg font-bold mb-4">Nuevo registro</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Fecha"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Peso"
              type="number"
              step="0.1"
              min="0"
              placeholder="70.5"
              unit="kg"
              value={weight}
              onChange={e => setWeight(e.target.value)}
            />
            <Input
              label="% Grasa"
              type="number"
              step="0.1"
              min="0"
              max="70"
              placeholder="15.0"
              unit="%"
              value={bodyFat}
              onChange={e => setBodyFat(e.target.value)}
            />
          </div>
          <MeasurementFields value={measurements} onChange={setMeasurements} />
          <PhotoUpload value={photo} onChange={setPhoto} />
          <Input
            label="Notas (opcional)"
            type="text"
            placeholder="Cómo te encuentras hoy..."
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={saving || (!weight && !bodyFat)}
            >
              {saving ? 'Guardando...' : 'Guardar'}
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}
