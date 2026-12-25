const metrics = [
  { label: 'Highest', unit: 'mg/dL' },
  { label: 'Lowest', unit: 'mg/dL' },
  { label: 'Average', unit: 'mg/dL' },
  { label: 'Readings' },
]

function ReportCard({ title }: { title: string }) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="text-xs text-slate-500">{metric.label}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-800">
              —{metric.unit ? ` ${metric.unit}` : ''}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export function ReportSummaries() {
  return (
    <section aria-labelledby="reports-heading" className="mt-9">
      <div className="mb-4">
        <h2 id="reports-heading" className="text-xl font-semibold tracking-tight text-slate-900">Reports</h2>
        <p className="mt-1 text-sm text-slate-500">A simple view of your recent readings.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ReportCard title="Daily report" />
        <ReportCard title="Month to date" />
        <ReportCard title="Previous month" />
      </div>
    </section>
  )
}
