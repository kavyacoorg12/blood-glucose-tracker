import type { ReactNode } from 'react'

interface AuthCardProps {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
}

export function AuthCard({ eyebrow, title, description, children, footer }: AuthCardProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f9f7] px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-[0_24px_80px_-32px_rgba(15,80,57,0.25)] lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-emerald-950 p-10 text-white lg:flex xl:p-12">
          <div className="absolute -right-28 -top-24 h-80 w-80 rounded-full bg-emerald-700/40 blur-3xl" />
          <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-emerald-200 ring-1 ring-white/15">
              <HeartPulseIcon />
            </div>
            <span className="text-lg font-semibold tracking-tight">sweety</span>
          </div>
          <div className="relative max-w-sm py-12">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">A little more clarity</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight">Feel good about every reading.</h2>
            <p className="mt-5 leading-7 text-emerald-100/75">Build steady habits with a calmer, more thoughtful way to keep an eye on your health.</p>
            <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-400/15 text-emerald-200"><TrendIcon /></span>
              <div>
                <p className="text-sm font-medium">Your health, in focus</p>
                <p className="mt-0.5 text-xs text-emerald-100/60">Small steps add up over time</p>
              </div>
            </div>
          </div>
          <p className="relative text-xs text-emerald-100/50">A friendly space for your wellness journey.</p>
        </section>
        <section className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><HeartPulseIcon /></div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">sweety</span>
          </div>
          <p className="text-sm font-semibold text-emerald-700">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-7 text-center text-sm text-slate-500">{footer}</div>
        </section>
      </div>
    </main>
  )
}

function HeartPulseIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 8.8c0 5.3-8.8 10.3-8.8 10.3S3.2 14.1 3.2 8.8A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.6Z"/><path d="M6.5 11.5h3l1.5-2.4 2.1 4 1.3-1.6h3.1"/></svg>
}

function TrendIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 17.5 9 12l3.5 3.5L20 7.5"/><path d="M14.5 7.5H20v5.5"/></svg>
}
