import { useState } from 'react'
import { BottomNav } from './components/layout/BottomNav'
import { Hoy } from './pages/Hoy'
import { Progreso } from './pages/Progreso'
import { Camera } from './pages/Camera'
import { Perfil } from './pages/Perfil'
import type { AppTab } from './types'

export function App() {
  const [tab, setTab] = useState<AppTab>('progreso')

  function handleTabChange(next: AppTab) {
    if (next === 'camara') {
      // Camera tab opens the log form in Progreso instead
      setTab('progreso')
    } else {
      setTab(next)
    }
  }

  return (
    <div className="relative h-full">
      <div className="h-full overflow-hidden">
        {tab === 'hoy'      && <Hoy />}
        {tab === 'progreso' && <Progreso />}
        {tab === 'perfil'   && <Perfil />}
        {tab === 'camara'   && <Camera onOpenLog={() => setTab('progreso')} />}
      </div>
      <BottomNav active={tab} onChange={handleTabChange} />
    </div>
  )
}
