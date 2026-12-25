import { Navigate, Outlet } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../constants/frontendRoutes'
import { useAuthStatus } from '../features/auth/hooks/useAuthStatus'

export function PublicRoutes() {
  const status = useAuthStatus()

  if (status === 'checking') {
    return <div className="grid min-h-screen place-items-center bg-[#f5f9f7] text-sm text-slate-500">Checking your session…</div>
  }

  if (status === 'authenticated') {
    return <Navigate to={FRONTEND_ROUTES.dashboard} replace />
  }

  return <Outlet />
}
