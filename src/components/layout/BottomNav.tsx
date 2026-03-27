import type { AppTab } from '../../types'

interface Props {
  active: AppTab
  onChange: (tab: AppTab) => void
}

const tabs: { id: AppTab; label: string; icon: string }[] = [
  { id: 'hoy',     label: 'Hoy',      icon: '🏠' },
  { id: 'progreso', label: 'Progreso', icon: '📈' },
  { id: 'camara',  label: 'Registrar', icon: '➕' },
  { id: 'perfil',  label: 'Perfil',   icon: '👤' },
]

export function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-bottom">
      <div className="flex">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors ${
              active === tab.id
                ? 'text-primary'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {tab.id === 'camara' ? (
              <div className="w-12 h-12 -mt-6 mb-0.5 rounded-full bg-primary flex items-center justify-center text-white text-2xl shadow-lg shadow-primary/30">
                {tab.icon}
              </div>
            ) : (
              <span className="text-xl">{tab.icon}</span>
            )}
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
