import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../../../constants/frontendRoutes'
import { authApi, getAuthRequestErrorMessage } from '../../../services/api/authApi'
import type { IUserDto } from '../../../types/dtos/user'

export function DashboardPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = (location.state as { user?: IUserDto } | null)?.user
  const logoutLock = useRef(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  async function handleLogout() {
    if (logoutLock.current || isLoggingOut) return

    logoutLock.current = true
    setIsLoggingOut(true)
    setLogoutError('')

    try {
      const response = await authApi.logout()
      if (!response.success) {
        setLogoutError(response.message || 'We could not log you out. Please try again.')
        return
      }

      navigate(FRONTEND_ROUTES.login, { replace: true })
    } catch (error: unknown) {
      setLogoutError(getAuthRequestErrorMessage(error, 'We could not log you out. Please try again.'))
    } finally {
      logoutLock.current = false
      setIsLoggingOut(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f9f7] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-4 shadow-sm sm:px-7">
          <Link to={FRONTEND_ROUTES.dashboard} className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><span aria-hidden="true" className="text-xl">♡</span></span>
            sweety
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="ml-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
          >
            {isLoggingOut && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-700/30 border-t-emerald-700" />}
            {isLoggingOut ? 'Logging out…' : 'Log out'}
          </button>
        </header>
        {logoutError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{logoutError}</p>}
        <section className="mt-8 rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm sm:mt-12 sm:p-10">
          <p className="text-sm font-semibold text-emerald-700">You’re signed in</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Welcome{user?.name ? `, ${user.name}` : ''}.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Your Sweety account is ready. This is your starting point for a more thoughtful blood glucose tracking experience.</p>
          <div className="mt-8 rounded-2xl bg-emerald-50/70 p-5 sm:p-6">
            <p className="text-sm font-semibold text-emerald-950">Dashboard coming soon</p>
            <p className="mt-2 text-sm leading-6 text-emerald-900/70">Your glucose tracking tools will live here. For now, your account is connected and ready.</p>
          </div>
        </section>
      </div>
    </main>
  )
}
