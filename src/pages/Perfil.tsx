import { PageShell } from '../components/layout/PageShell'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { ProfileForm } from '../components/perfil/ProfileForm'
import { ActivitySelector } from '../components/perfil/ActivitySelector'
import { GoalSelector } from '../components/perfil/GoalSelector'
import { TDEESummary } from '../components/perfil/TDEESummary'
import { useProfile } from '../hooks/useProfile'
import { useBiometrics } from '../hooks/useBiometrics'
import { useStreak } from '../hooks/useStreak'
import type { ActivityLevel, Goal, Sex } from '../types'

export function Perfil() {
  const { entries, latestWeight } = useBiometrics()
  const { profile, isLoading, tdee, targetCalories, targetMacros, updateProfile } = useProfile(latestWeight)
  const { streak } = useStreak(entries)

  async function handleProfileSave(data: { name: string; age: number; height: number; sex: Sex }) {
    await updateProfile(data, latestWeight)
  }

  async function handleActivityChange(v: ActivityLevel) {
    await updateProfile({ activity_level: v }, latestWeight)
  }

  async function handleGoalChange(v: Goal) {
    await updateProfile({ goal: v }, latestWeight)
  }

  if (isLoading) {
    return (
      <PageShell title="Perfil">
        <div className="flex items-center justify-center py-20 text-zinc-600">Cargando...</div>
      </PageShell>
    )
  }

  return (
    <PageShell
      title="Perfil"
      action={streak > 0 ? <Badge variant="accent">🔥 {streak} días de racha</Badge> : undefined}
    >
      <div className="flex flex-col gap-6">
        {/* Personal data */}
        <section>
          <h2 className="text-xs text-zinc-500 uppercase tracking-wide font-medium mb-3">Datos personales</h2>
          <Card>
            <ProfileForm profile={profile} onSave={handleProfileSave} />
          </Card>
        </section>

        {/* Activity */}
        <section>
          <h2 className="text-xs text-zinc-500 uppercase tracking-wide font-medium mb-3">Nivel de actividad</h2>
          <ActivitySelector
            value={profile?.activity_level ?? 'moderate'}
            onChange={handleActivityChange}
          />
        </section>

        {/* Goal */}
        <section>
          <h2 className="text-xs text-zinc-500 uppercase tracking-wide font-medium mb-3">Objetivo</h2>
          <GoalSelector
            value={profile?.goal ?? 'maintenance'}
            onChange={handleGoalChange}
          />
        </section>

        {/* TDEE summary */}
        <section>
          <h2 className="text-xs text-zinc-500 uppercase tracking-wide font-medium mb-3">Tu TDEE y macros</h2>
          <TDEESummary
            tdee={tdee}
            targetCalories={targetCalories}
            targetMacros={targetMacros}
            hasWeight={latestWeight != null}
          />
        </section>
      </div>
    </PageShell>
  )
}
