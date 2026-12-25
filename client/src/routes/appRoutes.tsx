import { Navigate, Route, Routes } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../constants/frontendRoutes'
import { DashboardPage } from '../features/dashboard/pages/DashboardPage'
import { LoginPage } from '../features/auth/pages/LoginPage'
import { SignupPage } from '../features/auth/pages/SignupPage'
import { PublicRoutes } from './publicRoutes'
import { UserRoutes } from './userRoutes'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicRoutes />}>
        <Route path={FRONTEND_ROUTES.login} element={<LoginPage />} />
        <Route path={FRONTEND_ROUTES.signup} element={<SignupPage />} />
      </Route>
      <Route element={<UserRoutes />}>
        <Route path={FRONTEND_ROUTES.dashboard} element={<DashboardPage />} />
      </Route>
      <Route path="/" element={<Navigate to={FRONTEND_ROUTES.login} replace />} />
      <Route path="*" element={<Navigate to={FRONTEND_ROUTES.login} replace />} />
    </Routes>
  )
}
