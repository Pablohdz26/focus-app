import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '../ui/Input'
import type { UserProfile, Sex } from '../../types'

interface FormData {
  name: string
  age: number
  height: number
  sex: Sex
}

interface Props {
  profile: UserProfile | null
  onSave: (data: FormData) => void
}

export function ProfileForm({ profile, onSave }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    defaultValues: { name: '', age: 25, height: 170, sex: 'male' },
  })

  useEffect(() => {
    if (profile) reset({ name: profile.name, age: profile.age, height: profile.height, sex: profile.sex })
  }, [profile, reset])

  return (
    <form onBlur={handleSubmit(onSave)} onSubmit={handleSubmit(onSave)} className="flex flex-col gap-4">
      <Input
        label="Nombre"
        placeholder="Tu nombre"
        {...register('name')}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Edad"
          type="number"
          unit="años"
          {...register('age', { min: 10, max: 100, valueAsNumber: true })}
          error={errors.age ? 'Entre 10 y 100' : undefined}
        />
        <Input
          label="Altura"
          type="number"
          unit="cm"
          {...register('height', { min: 100, max: 250, valueAsNumber: true })}
          error={errors.height ? 'Entre 100 y 250' : undefined}
        />
      </div>
      <div>
        <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-2">Sexo biológico</p>
        <div className="grid grid-cols-2 gap-3">
          {(['male', 'female'] as Sex[]).map(s => (
            <label
              key={s}
              className="relative flex items-center justify-center p-3 bg-zinc-800 border border-border rounded-xl cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition-colors"
            >
              <input type="radio" value={s} {...register('sex')} className="sr-only" />
              <span className="text-sm font-medium">{s === 'male' ? '♂ Hombre' : '♀ Mujer'}</span>
            </label>
          ))}
        </div>
      </div>
    </form>
  )
}
