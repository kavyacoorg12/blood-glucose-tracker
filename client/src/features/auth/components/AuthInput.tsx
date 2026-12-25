import { useState } from 'react'
import type { ChangeEvent } from 'react'

interface AuthInputProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'password'
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  error?: string
  placeholder?: string
  autoComplete: string
}

export function AuthInput({ id, label, type = 'text', value, onChange, error, placeholder, autoComplete }: AuthInputProps) {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const inputType = type === 'password' && passwordVisible ? 'text' : type

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">{label}</label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${error ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-100'} ${type === 'password' ? 'pr-16' : ''}`}
        />
        {type === 'password' && (
          <button type="button" onClick={() => setPasswordVisible((visible) => !visible)} className="absolute inset-y-0 right-3 my-auto h-9 px-2 text-xs font-semibold text-slate-500 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-600" aria-label={passwordVisible ? 'Hide password' : 'Show password'}>
            {passwordVisible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>}
    </div>
  )
}
