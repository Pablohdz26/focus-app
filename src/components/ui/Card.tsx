interface Props {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '' }: Props) {
  return (
    <div className={`bg-card border border-border rounded-2xl p-4 ${className}`}>
      {children}
    </div>
  )
}
