import { useEffect, useState } from 'react'
import { authApi } from '../../../services/api/authApi'

export type AuthStatus = 'checking' | 'authenticated' | 'anonymous'

export function useAuthStatus(): AuthStatus {
  const [status, setStatus] = useState<AuthStatus>('checking')

  useEffect(() => {
    let active = true

    authApi.getCurrentUser()
      .then((response) => {
        if (active) setStatus(response.success ? 'authenticated' : 'anonymous')
      })
      .catch(() => {
        if (active) setStatus('anonymous')
      })

    return () => {
      active = false
    }
  }, [])

  return status
}
