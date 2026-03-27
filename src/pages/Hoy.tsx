import { PageShell } from '../components/layout/PageShell'
import { Card } from '../components/ui/Card'

export function Hoy() {
  return (
    <PageShell title="FOCUS" subtitle="Hoy">
      <Card className="flex flex-col items-center py-10 text-center gap-3">
        <span className="text-5xl">🚀</span>
        <h3 className="text-lg font-semibold">Dashboard próximamente</h3>
        <p className="text-sm text-zinc-500">
          Aquí verás tus calorías, macros y hábitos del día.<br />
          Por ahora, ve a <strong className="text-white">Progreso</strong> o <strong className="text-white">Perfil</strong>.
        </p>
      </Card>
    </PageShell>
  )
}
