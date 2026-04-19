import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { saveTokens } from '../lib/tokenStore'
import { redirectToLogin } from '../lib/apiClient'

export const Route = createFileRoute('/callback')({
  validateSearch: (search: Record<string, unknown>) => ({
    access_token: typeof search.access_token === 'string' ? search.access_token : undefined,
    refresh_token: typeof search.refresh_token === 'string' ? search.refresh_token : undefined,
    token_type: typeof search.token_type === 'string' ? search.token_type : undefined,
  }),
  component: CallbackPage,
})

function CallbackPage() {
  const navigate = useNavigate()
  const { access_token, refresh_token, token_type } = Route.useSearch()

  useEffect(() => {
    if (access_token && refresh_token) {
      saveTokens({
        access_token,
        refresh_token,
        token_type: token_type ?? 'Bearer',
      })
      navigate({ to: '/' })
    } else {
      redirectToLogin()
    }
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p style={{ color: 'var(--c-text-muted)' }}>Authenticating...</p>
    </div>
  )
}
