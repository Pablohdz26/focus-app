import { useState, useMemo } from 'react'
import { PageShell } from '../components/layout/PageShell'
import { EmptyState } from '../components/ui/EmptyState'
import { Card } from '../components/ui/Card'
import { WeightChart } from '../components/charts/WeightChart'
import { BodyFatChart } from '../components/charts/BodyFatChart'
import { MeasurementsTable } from '../components/charts/MeasurementsTable'
import { EntryCard } from '../components/biometrics/EntryCard'
import { EntryForm } from '../components/biometrics/EntryForm'
import { useBiometrics } from '../hooks/useBiometrics'
import { useStreak } from '../hooks/useStreak'
import { Badge } from '../components/ui/Badge'

const PERIODS = [
  { label: '1M', days: 30 },
  { label: '3M', days: 90 },
  { label: 'Todo', days: 0 },
]

export function Progreso() {
  const { entries, isLoading, add, remove } = useBiometrics()
  const { streak } = useStreak(entries)
  const [showForm, setShowForm] = useState(false)
  const [period, setPeriod] = useState(30)

  const hasWeight = entries.some(e => e.weight != null)
  const hasBf = entries.some(e => e.body_fat != null)
  const hasMeasurements = entries.some(e => e.measurements)

  const filteredEntries = useMemo(() => {
    if (period === 0) return entries
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - period)
    const cutoffStr = cutoff.toISOString().split('T')[0]
    return entries.filter(e => e.date >= cutoffStr)
  }, [entries, period])

  return (
    <>
      <PageShell
        title="Progreso"
        subtitle={streak > 0 ? undefined : 'Registra tu evolución'}
        action={streak > 0 ? <Badge variant="accent">🔥 {streak} días</Badge> : undefined}
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-20 text-zinc-600">Cargando...</div>
        ) : entries.length === 0 ? (
          <EmptyState
            icon="📊"
            title="Sin registros todavía"
            description="Pulsa el botón + para registrar tu primer peso y empezar a ver tu progreso."
            action={
              <button
                onClick={() => setShowForm(true)}
                className="bg-primary text-white px-6 py-3 rounded-xl font-semibold"
              >
                Primer registro
              </button>
            }
          />
        ) : (
          <div className="flex flex-col gap-4">
            {/* Period selector */}
            <div className="flex gap-2">
              {PERIODS.map(p => (
                <button
                  key={p.label}
                  onClick={() => setPeriod(p.days)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    period === p.days ? 'bg-primary text-white' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Weight chart */}
            {hasWeight && (
              <Card>
                <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wide font-medium">Peso corporal</p>
                <WeightChart entries={filteredEntries} period={period || undefined} />
                <div className="flex gap-4 mt-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-primary opacity-50" />
                    <span className="text-xs text-zinc-500">Peso real</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-accent" />
                    <span className="text-xs text-zinc-500">Media 7 días</span>
                  </div>
                </div>
              </Card>
            )}

            {/* Body fat chart */}
            {hasBf && (
              <Card>
                <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wide font-medium">% Grasa corporal</p>
                <BodyFatChart entries={filteredEntries} />
              </Card>
            )}

            {/* Measurements */}
            {hasMeasurements && (
              <Card>
                <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wide font-medium">Medidas (último registro)</p>
                <MeasurementsTable entries={entries} />
              </Card>
            )}

            {/* History list */}
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wide font-medium mb-3">Historial</p>
              <div className="flex flex-col gap-2">
                {entries.map(entry => (
                  <EntryCard key={entry.id} entry={entry} onDelete={remove} />
                ))}
              </div>
            </div>
          </div>
        )}
      </PageShell>

      {/* FAB */}
      <button
        onClick={() => setShowForm(true)}
        className="fixed bottom-24 right-4 z-30 w-14 h-14 rounded-full bg-primary shadow-lg shadow-primary/30 text-white text-2xl flex items-center justify-center hover:bg-indigo-400 transition-colors"
      >
        +
      </button>

      {showForm && (
        <EntryForm onSave={add} onClose={() => setShowForm(false)} />
      )}
    </>
  )
}
