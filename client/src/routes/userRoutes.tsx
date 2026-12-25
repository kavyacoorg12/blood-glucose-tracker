import { Navigate, Outlet } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../constants/frontendRoutes'
import { useAuthStatus } from '../features/auth/hooks/useAuthStatus'

export function UserRoutes() {
  const status = useAuthStatus()

  if (status === 'checking') {
    return <div className="grid min-h-screen place-items-center bg-[#f5f9f7] text-sm text-slate-500">Checking your session…</div>
  }

  if (status === 'anonymous') {
    return <Navigate to={FRONTEND_ROUTES.login} replace />
  }

  return <Outlet />
}
