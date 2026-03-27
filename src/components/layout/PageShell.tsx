interface Props {
  title: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
}

export function PageShell({ title, subtitle, action, children }: Props) {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-white">
      <header className="px-4 pt-6 pb-3 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="text-sm text-zinc-400 mt-0.5">{subtitle}</p>}
        </div>
        {action && <div className="mt-1">{action}</div>}
      </header>
      <main className="flex-1 overflow-y-auto px-4 pb-28">
        {children}
      </main>
    </div>
  )
}
