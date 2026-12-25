import type { IMonthlyReportDto } from '../../../types/api/report'

const metrics = [
  { label: 'Highest', key: 'highest' as const, unit: 'mg/dL' },
  { label: 'Lowest', key: 'lowest' as const, unit: 'mg/dL' },
  { label: 'Average', key: 'average' as const, unit: 'mg/dL' },
  { label: 'Readings', key: 'totalReadings' as const },
]

function ReportCard({ title, report }: { title: string; report: IMonthlyReportDto | null }) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      {report?.summary.totalReadings === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No readings were recorded for this period.</p>
      ) : (
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-xs text-slate-500">{metric.label}</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-800">
                {report?.summary[metric.key] ?? '—'}{metric.unit && report?.summary[metric.key] !== null ? ` ${metric.unit}` : ''}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  )
}

interface ReportSummariesProps {
  monthToDate: IMonthlyReportDto | null
  previousMonth: IMonthlyReportDto | null
  isLoading: boolean
  error: string
}

export function ReportSummaries({ monthToDate, previousMonth, isLoading, error }: ReportSummariesProps) {
  return (
    <section aria-labelledby="reports-heading" className="mt-9">
      <div className="mb-4">
        <h2 id="reports-heading" className="text-xl font-semibold tracking-tight text-slate-900">Reports</h2>
        <p className="mt-1 text-sm text-slate-500">A simple view of your recent readings.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {error ? (
          <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-6 text-sm text-rose-700 md:col-span-2">{error}</p>
        ) : isLoading ? (
          <p role="status" className="rounded-2xl border border-slate-100 bg-white px-5 py-6 text-sm text-slate-500 md:col-span-2">Loading reports…</p>
        ) : (
          <>
            <ReportCard title="Month to date" report={monthToDate} />
            <ReportCard title="Previous month" report={previousMonth} />
          </>
        )}
      </div>
    </section>
  )
}
