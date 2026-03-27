import { PageShell } from '../components/layout/PageShell'
import { Card } from '../components/ui/Card'

interface Props {
  onOpenLog: () => void
}

export function Camera({ onOpenLog }: Props) {
  return (
    <PageShell title="Registrar">
      <Card className="flex flex-col items-center py-10 text-center gap-3">
        <span className="text-5xl">📷</span>
        <h3 className="text-lg font-semibold">AI Scanner próximamente</h3>
        <p className="text-sm text-zinc-500 mb-4">
          El escáner de alimentos con Claude Vision llegará en la próxima versión.
        </p>
        <button
          onClick={onOpenLog}
          className="bg-primary text-white px-6 py-3 rounded-xl font-semibold"
        >
          Registrar peso ahora
        </button>
      </Card>
    </PageShell>
  )
}
