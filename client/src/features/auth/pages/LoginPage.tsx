import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../../../constants/frontendRoutes'
import { AuthCard } from '../components/AuthCard'
import { AuthInput } from '../components/AuthInput'
import { SubmitButton } from '../components/SubmitButton'
import { authApi, getAuthRequestErrorMessage } from '../../../services/api/authApi'
import { loginSchema } from '../../../utils/validations/authSchemas'
import type { LoginFormValues } from '../../../utils/validations/authSchemas'

const emptyForm: LoginFormValues = { email: '', password: '' }

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const submissionLock = useRef(false)
  const signupSuccess = (location.state as { signupSuccess?: string } | null)?.signupSuccess
  const [values, setValues] = useState<LoginFormValues>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>({})
  const [backendError, setBackendError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function updateField(field: keyof LoginFormValues, event: ChangeEvent<HTMLInputElement>) {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setBackendError('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionLock.current || isLoading) return

    const result = loginSchema.safeParse(values)
    if (!result.success) {
      const nextErrors: Partial<Record<keyof LoginFormValues, string>> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0]
        if (typeof field === 'string' && field in values) {
          const key = field as keyof LoginFormValues
          nextErrors[key] ??= issue.message
        }
      }
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setBackendError('')
    submissionLock.current = true
    setIsLoading(true)
    try {
      const response = await authApi.login(result.data)
      if (!response.success) {
        setBackendError(response.message || 'We could not log you in. Please try again.')
        return
      }
      navigate(FRONTEND_ROUTES.dashboard, { state: { user: response.data }, replace: true })
    } catch (error: unknown) {
      setBackendError(getAuthRequestErrorMessage(error, 'We could not log you in. Please try again.'))
    } finally {
      submissionLock.current = false
      setIsLoading(false)
    }
  }

  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Log in to Sweety"
      description="Pick up where you left off and keep your wellness journey in view."
      footer={<>Don't have an account? <Link to={FRONTEND_ROUTES.signup} className="font-semibold text-emerald-700 hover:text-emerald-800">Sign up</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {signupSuccess && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{signupSuccess}</p>}
        {backendError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{backendError}</p>}
        <AuthInput id="email" label="Email address" type="email" value={values.email} onChange={(event) => updateField('email', event)} error={errors.email} placeholder="you@example.com" autoComplete="email" />
        <AuthInput id="password" label="Password" type="password" value={values.password} onChange={(event) => updateField('password', event)} error={errors.password} placeholder="Enter your password" autoComplete="current-password" />
        <SubmitButton loading={isLoading}>Log in</SubmitButton>
      </form>
    </AuthCard>
  )
}
