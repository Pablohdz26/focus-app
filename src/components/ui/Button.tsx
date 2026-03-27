interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const variants = {
  primary:   'bg-primary hover:bg-indigo-400 text-white shadow-lg shadow-primary/20',
  secondary: 'bg-card border border-border hover:border-zinc-500 text-white',
  ghost:     'text-zinc-400 hover:text-white hover:bg-zinc-800',
  danger:    'bg-danger/10 hover:bg-danger/20 text-danger border border-danger/30',
}
const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm font-medium',
  lg: 'px-6 py-3 text-base font-semibold',
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }: Props) {
  return (
    <button
      {...props}
      className={`rounded-xl transition-colors disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
    />
  )
}
