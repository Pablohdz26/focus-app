interface Props {
  children: React.ReactNode
  variant?: 'primary' | 'accent' | 'zinc'
}

const variants = {
  primary: 'bg-primary/20 text-primary',
  accent: 'bg-accent/20 text-accent',
  zinc: 'bg-zinc-700 text-zinc-300',
}

export function Badge({ children, variant = 'primary' }: Props) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  )
}
