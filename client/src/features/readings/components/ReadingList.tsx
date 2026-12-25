import type { IReadingDto, ReadingTimeSlot } from '../../../types/dtos/reading'
import { formatReadingDate } from '../../../utils/dates'

interface ReadingListProps {
  readings: IReadingDto[]
  showDate?: boolean
  onEdit: (reading: IReadingDto) => void
  onDelete: (readingId: string) => void
}

const timeSlotLabels: Record<ReadingTimeSlot, string> = {
  MORNING_FASTING: 'Morning / Fasting',
  AFTER_BREAKFAST: 'After Breakfast',
  AFTER_LUNCH: 'After Lunch',
  AFTER_DINNER: 'After Dinner',
}

export function ReadingList({ readings, showDate = false, onEdit, onDelete }: ReadingListProps) {
  if (readings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
        <h3 className="mt-3 font-semibold text-slate-900">No readings for this date</h3>
        <p className="mt-1 text-sm text-slate-500">Add a reading to start building your daily picture.</p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white shadow-sm">
      {readings.map((reading) => (
        <li key={reading.readingId} className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden="true">●</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">{timeSlotLabels[reading.timeSlot]}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {showDate ? formatReadingDate(reading.date) : 'Blood glucose'}
            </p>
          </div>
          <p className="mr-auto text-right sm:mr-3">
            <span className="text-lg font-semibold text-slate-900">{reading.value}</span>
            <span className="ml-1 text-xs text-slate-500">mg/dL</span>
          </p>
          <div className="ml-auto flex gap-2 sm:ml-0">
            <button type="button" onClick={() => onEdit(reading)} className="rounded-lg px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700">Edit</button>
            <button type="button" onClick={() => onDelete(reading.readingId)} className="rounded-lg px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-rose-600">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}
