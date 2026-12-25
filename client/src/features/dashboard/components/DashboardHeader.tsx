import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../../../constants/frontendRoutes'
import { authApi, getAuthRequestErrorMessage } from '../../../services/api/authApi'

export function DashboardHeader() {
  const navigate = useNavigate()
  const submissionLock = useRef(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [error, setError] = useState('')

  async function handleLogout() {
    if (submissionLock.current) return
    submissionLock.current = true
    setIsLoggingOut(true)
    setError('')

    try {
      const response = await authApi.logout()
      if (!response.success) {
        setError(response.message || 'Could not log out. Please try again.')
        return
      }
      navigate(FRONTEND_ROUTES.login, { replace: true })
    } catch (caught: unknown) {
      setError(getAuthRequestErrorMessage(caught, 'Could not log out. Please try again.'))
    } finally {
      submissionLock.current = false
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <header className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-4 shadow-sm sm:px-7">
        <Link to={FRONTEND_ROUTES.dashboard} className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden="true">♡</span>
          sweety
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="ml-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
        >
          {isLoggingOut && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-700/30 border-t-emerald-700" />}
          {isLoggingOut ? 'Logging out…' : 'Log out'}
        </button>
      </header>
      {error && <p role="alert" className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
    </>
  )
}
