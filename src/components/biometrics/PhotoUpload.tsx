import { useRef } from 'react'

interface Props {
  value?: string
  onChange: (base64: string | undefined) => void
}

export function PhotoUpload({ value, onChange }: Props) {
  const ref = useRef<HTMLInputElement>(null)

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result as string)
    reader.readAsDataURL(file)
  }

  return (
    <div>
      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-2">Foto (opcional)</p>
      {value ? (
        <div className="relative">
          <img src={value} alt="preview" className="w-full h-40 object-cover rounded-xl" />
          <button
            type="button"
            onClick={() => { onChange(undefined); if (ref.current) ref.current.value = '' }}
            className="absolute top-2 right-2 bg-zinc-900/80 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="w-full h-24 border-2 border-dashed border-border rounded-xl flex items-center justify-center text-zinc-500 hover:border-primary hover:text-primary transition-colors"
        >
          📷 Añadir foto
        </button>
      )}
      <input ref={ref} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
    </div>
  )
}
