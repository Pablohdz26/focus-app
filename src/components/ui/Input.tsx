interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  unit?: string
}

export function Input({ label, error, unit, className = '', ...props }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-zinc-400 uppercase tracking-wide">
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          className={`w-full bg-zinc-800 border ${error ? 'border-danger' : 'border-border'} rounded-xl px-3 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-primary transition-colors ${unit ? 'pr-12' : ''} ${className}`}
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500">
            {unit}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
}
