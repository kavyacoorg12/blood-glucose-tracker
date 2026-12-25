import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { DashboardHeader } from '../components/DashboardHeader'
import { ReadingFormModal } from '../../readings/components/ReadingFormModal'
import { ReadingList } from '../../readings/components/ReadingList'
import { ReadingSummaryCards } from '../../readings/components/ReadingSummaryCards'
import { useReadings } from '../../readings/hooks/useReadings'
import { ReportSummaries } from '../../reports/components/ReportSummaries'
import { useReports } from '../../reports/hooks/useReports'
import { formatReadingDate, localDateString } from '../../../utils/dates'
import type { IUserDto } from '../../../types/dtos/user'
import type { ICreateReadingInput, IReadingDto } from '../../../types/dtos/reading'

export function DashboardPage() {
  const location = useLocation()
  const user = (location.state as { user?: IUserDto } | null)?.user
  const today = localDateString(new Date())
  const [selectedDate, setSelectedDate] = useState(today)
  const [readingView, setReadingView] = useState<'selected-date' | 'all-readings'>('selected-date')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingReading, setEditingReading] = useState<IReadingDto | undefined>()
  const [notice, setNotice] = useState('')
  const [actionError, setActionError] = useState('')
  const { readings, allReadings, isLoading, error, refresh, createReading, updateReading, deleteReading } = useReadings(selectedDate)
  const { daily, monthToDate, previousMonth, isLoading: isReportLoading, error: reportError, refresh: refreshReports } = useReports(selectedDate)

  const displayedReadings = readingView === 'all-readings' ? allReadings : readings

  function openNewForm() {
    setEditingReading(undefined)
    setIsFormOpen(true)
    setNotice('')
    setActionError('')
  }

  function openEditForm(reading: IReadingDto) {
    setEditingReading(reading)
    setIsFormOpen(true)
    setNotice('')
    setActionError('')
  }

  async function saveReading(input: ICreateReadingInput) {
    if (editingReading) {
      await updateReading(editingReading.readingId, input)
      setNotice('Reading updated.')
    } else {
      await createReading(input)
      setNotice('Reading added.')
    }
    refreshReports()
    setSelectedDate(input.date)
    setActionError('')
  }

  async function removeReading(readingId: string) {
    setActionError('')
    setNotice('')
    try {
      await deleteReading(readingId)
      refreshReports()
      setNotice('Reading deleted.')
    } catch (caught: unknown) {
      setActionError(caught instanceof Error ? caught.message : 'Could not delete this reading. Please try again.')
    }
  }

  const selectedDateLabel = formatReadingDate(selectedDate)

  return (
    <main className="min-h-screen bg-[#f5f9f7] px-4 py-6 sm:px-7 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <DashboardHeader />

        <section className="mt-7 flex flex-col gap-4 sm:mt-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-700">Your dashboard</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Welcome{user?.name ? `, ${user.name}` : ''}.</h1>
            <p className="mt-2 text-sm text-slate-600">A clear view of your readings and recent patterns.</p>
          </div>
          <label className="block w-full text-sm font-medium text-slate-700 sm:w-52">
            Reading date
            <input type="date" value={selectedDate} max={today} onChange={(event) => setSelectedDate(event.target.value)} className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
          </label>
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Daily summary</h2>
            <p className="mt-0.5 text-sm text-slate-500">{selectedDateLabel}</p>
          </div>
        </div>
        <div className="mt-4"><ReadingSummaryCards summary={daily?.summary ?? null} isLoading={isReportLoading} error={reportError} /></div>

        <section className="mt-8" aria-labelledby="readings-heading">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="readings-heading" className="text-xl font-semibold tracking-tight text-slate-900">Readings</h2>
              <p className="mt-1 text-sm text-slate-500">{readingView === 'all-readings' ? 'All recorded measurements.' : 'Measurements recorded for the selected day.'}</p>
            </div>
            <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-end">
              <div role="group" aria-label="Reading view" className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
                <button
                  type="button"
                  aria-pressed={readingView === 'selected-date'}
                  onClick={() => setReadingView('selected-date')}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-sm ${readingView === 'selected-date' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'}`}
                >
                  Selected Date
                </button>
                <button
                  type="button"
                  aria-pressed={readingView === 'all-readings'}
                  onClick={() => setReadingView('all-readings')}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-sm ${readingView === 'all-readings' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'}`}
                >
                  All Readings
                </button>
              </div>
              <button type="button" onClick={openNewForm} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
                <span aria-hidden="true" className="text-lg leading-none">+</span> New reading
              </button>
            </div>
          </div>

          {notice && <p role="status" className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
          {actionError && <p role="alert" className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{actionError}</p>}
          {error && (
            <div role="alert" className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <span>{error}</span><button type="button" onClick={() => void refresh()} className="font-semibold underline">Try again</button>
            </div>
          )}
          {isLoading ? (
            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-10 text-center text-sm text-slate-500">Loading readings…</div>
          ) : (
            <ReadingList readings={displayedReadings} showDate={readingView === 'all-readings'} onEdit={openEditForm} onDelete={(id) => void removeReading(id)} />
          )}
        </section>

        <ReportSummaries monthToDate={monthToDate} previousMonth={previousMonth} isLoading={isReportLoading} error={reportError} />

      </div>

      {isFormOpen && (
        <ReadingFormModal
          reading={editingReading}
          onClose={() => setIsFormOpen(false)}
          onSave={saveReading}
        />
      )}
    </main>
  )
}
