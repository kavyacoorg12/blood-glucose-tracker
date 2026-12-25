import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FRONTEND_ROUTES } from '../../../constants/frontendRoutes'
import { AuthCard } from '../components/AuthCard'
import { AuthInput } from '../components/AuthInput'
import { SubmitButton } from '../components/SubmitButton'
import { authApi, getAuthRequestErrorMessage } from '../../../services/api/authApi'
import { signupSchema } from '../../../utils/validations/authSchemas'
import type { SignupFormValues } from '../../../utils/validations/authSchemas'

const emptyForm: SignupFormValues = { name: '', email: '', password: '' }

export function SignupPage() {
  const navigate = useNavigate()
  const submissionLock = useRef(false)
  const [values, setValues] = useState<SignupFormValues>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof SignupFormValues, string>>>({})
  const [backendError, setBackendError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function updateField(field: keyof SignupFormValues, event: ChangeEvent<HTMLInputElement>) {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setBackendError('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionLock.current || isLoading) return

    const result = signupSchema.safeParse(values)
    if (!result.success) {
      const nextErrors: Partial<Record<keyof SignupFormValues, string>> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0]
        if (typeof field === 'string' && field in values) {
          const key = field as keyof SignupFormValues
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
      const response = await authApi.signup(result.data)
      if (!response.success) {
        setBackendError(response.message || 'We could not create your account. Please try again.')
        return
      }
      navigate(FRONTEND_ROUTES.login, { state: { signupSuccess: response.message }, replace: true })
    } catch (error: unknown) {
      setBackendError(getAuthRequestErrorMessage(error, 'We could not create your account. Please try again.'))
    } finally {
      submissionLock.current = false
      setIsLoading(false)
    }
  }

  return (
    <AuthCard
      eyebrow="Start your wellness journey"
      title="Create your account"
      description="A thoughtful place to stay connected with your blood glucose health."
      footer={<>Already have an account? <Link to={FRONTEND_ROUTES.login} className="font-semibold text-emerald-700 hover:text-emerald-800">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {backendError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{backendError}</p>}
        <AuthInput id="name" label="Full name" value={values.name} onChange={(event) => updateField('name', event)} error={errors.name} placeholder="Your name" autoComplete="name" />
        <AuthInput id="email" label="Email address" type="email" value={values.email} onChange={(event) => updateField('email', event)} error={errors.email} placeholder="you@example.com" autoComplete="email" />
        <div className="space-y-2">
          <AuthInput id="password" label="Password" type="password" value={values.password} onChange={(event) => updateField('password', event)} error={errors.password} placeholder="Create a strong password" autoComplete="new-password" />
          <p className="text-xs leading-5 text-slate-500">Use 8–72 characters with uppercase and lowercase letters, a number, and a special character.</p>
        </div>
        <SubmitButton loading={isLoading}>Create account</SubmitButton>
        <p className="text-center text-xs leading-5 text-slate-400">By continuing, you agree to use Sweety as a personal wellness tool.</p>
      </form>
    </AuthCard>
  )
}
