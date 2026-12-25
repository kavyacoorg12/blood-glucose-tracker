import type { IReportSummaryDto } from '../../../types/api/report'

interface ReadingSummaryCardsProps {
  summary: IReportSummaryDto | null
  isLoading: boolean
  error: string
}

export function ReadingSummaryCards({ summary, isLoading, error }: ReadingSummaryCardsProps) {
  if (isLoading) {
    return <p role="status" className="rounded-2xl border border-slate-100 bg-white px-5 py-8 text-center text-sm text-slate-500">Loading daily report…</p>
  }

  if (error) {
    return <p role="status" className="rounded-2xl border border-slate-100 bg-white px-5 py-8 text-center text-sm text-slate-500">Daily report is unavailable right now.</p>
  }

  if (!summary || summary.totalReadings === 0) {
    return <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-500">No readings were recorded for this date.</p>
  }

  const summaryItems = [
    { label: 'Highest', value: summary.highest, unit: 'mg/dL' },
    { label: 'Lowest', value: summary.lowest, unit: 'mg/dL' },
    { label: 'Average', value: summary.average, unit: 'mg/dL' },
    { label: 'Total readings', value: summary.totalReadings },
  ]

  return (
    <section aria-label="Daily reading summary" className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {summaryItems.map((item) => (
        <article key={item.label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm font-medium text-slate-500">{item.label}</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-2xl font-semibold tracking-tight text-slate-900">{item.value ?? '—'}</span>
            {item.unit && item.value !== null && <span className="text-[11px] text-slate-500">{item.unit}</span>}
          </div>
        </article>
      ))}
    </section>
  )
}
