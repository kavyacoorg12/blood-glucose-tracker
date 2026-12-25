import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { READING_TIME_SLOTS } from '../../../types/dtos/reading'
import type { ICreateReadingInput, IReadingDto, ReadingTimeSlot } from '../../../types/dtos/reading'
import { readingSchema } from '../../../utils/validations/readingSchemas'
import { localDateString } from '../../../utils/dates'

interface ReadingFormModalProps {
  reading?: IReadingDto
  onClose: () => void
  onSave: (input: ICreateReadingInput) => Promise<void>
}

interface FormState {
  date: string
  timeSlot: ReadingTimeSlot
  value: string
}

const slotLabels: Record<ReadingTimeSlot, string> = {
  MORNING_FASTING: 'Morning / Fasting',
  AFTER_BREAKFAST: 'After Breakfast',
  AFTER_LUNCH: 'After Lunch',
  AFTER_DINNER: 'After Dinner',
}

function initialState(reading?: IReadingDto): FormState {
  return {
    date: reading?.date.slice(0, 10) ?? localDateString(new Date()),
    timeSlot: reading?.timeSlot ?? 'MORNING_FASTING',
    value: reading ? String(reading.value) : '',
  }
}

export function ReadingFormModal({ reading, onClose, onSave }: ReadingFormModalProps) {
  const [values, setValues] = useState<FormState>(() => initialState(reading))
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitError, setSubmitError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !isSaving) onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isSaving, onClose])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving) return

    const result = readingSchema.safeParse({ ...values, value: values.value })
    if (!result.success) {
      const nextErrors: Partial<Record<keyof FormState, string>> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0]
        if (typeof field === 'string' && field in values) {
          const key = field as keyof FormState
          nextErrors[key] ??= issue.message
        }
      }
      setErrors(nextErrors)
      return
    }

    setIsSaving(true)
    setSubmitError('')
    try {
      await onSave(result.data)
      onClose()
    } catch (error: unknown) {
      setSubmitError(error instanceof Error ? error.message : 'Could not save this reading. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  function update<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSubmitError('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !isSaving) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="reading-form-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-xl sm:max-w-lg sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-emerald-700">Blood glucose</p>
            <h2 id="reading-form-title" className="mt-1 text-xl font-semibold tracking-tight text-slate-900">{reading ? 'Edit reading' : 'Add a reading'}</h2>
          </div>
          <button type="button" onClick={onClose} disabled={isSaving} aria-label="Close form" className="grid h-9 w-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100 disabled:opacity-50">×</button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {submitError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{submitError}</p>}
          <label className="block text-sm font-medium text-slate-700">
            Date
            <input type="date" value={values.date} max={localDateString(new Date())} onChange={(event) => update('date', event.target.value)} aria-invalid={Boolean(errors.date)} className="mt-2 block w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
            {errors.date && <span className="mt-1 block text-xs text-rose-600">{errors.date}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Time slot
            <select value={values.timeSlot} onChange={(event) => update('timeSlot', event.target.value as ReadingTimeSlot)} className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100">
              {READING_TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slotLabels[slot]}</option>)}
            </select>
            {errors.timeSlot && <span className="mt-1 block text-xs text-rose-600">{errors.timeSlot}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Glucose value <span className="font-normal text-slate-500">(mg/dL)</span>
            <input type="number" inputMode="numeric" min="40" max="600" step="1" value={values.value} onChange={(event) => update('value', event.target.value)} placeholder="e.g. 112" aria-invalid={Boolean(errors.value)} className="mt-2 block w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
            {errors.value && <span className="mt-1 block text-xs text-rose-600">{errors.value}</span>}
          </label>
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} disabled={isSaving} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50">Cancel</button>
            <button type="submit" disabled={isSaving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60">
              {isSaving && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
              {isSaving ? 'Saving…' : reading ? 'Save changes' : 'Add reading'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
