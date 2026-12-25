const summaryItems = [
  { label: 'Highest', unit: 'mg/dL' },
  { label: 'Lowest', unit: 'mg/dL' },
  { label: 'Average', unit: 'mg/dL' },
  { label: 'Total readings' },
]

export function ReadingSummaryCards() {
  return (
    <section aria-label="Daily reading summary" className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {summaryItems.map((item) => (
        <article key={item.label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm font-medium text-slate-500">{item.label}</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-2xl font-semibold tracking-tight text-slate-900">—</span>
            {item.unit && <span className="text-[11px] text-slate-500">{item.unit}</span>}
          </div>
        </article>
      ))}
    </section>
  )
}
