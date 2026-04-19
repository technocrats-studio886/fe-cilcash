import { API_BASE_URL } from './config'
import { clearTokens, getAuthHeader } from './tokenStore'

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly body?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const { headers: optHeaders, body: reqBody, ...restOptions } = options

  const authHeader = getAuthHeader()
  const headers: Record<string, string> = {
    ...(reqBody ? { 'Content-Type': 'application/json' } : {}),
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(optHeaders as Record<string, string>),
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...restOptions,
    ...(reqBody ? { body: reqBody } : {}),
    headers,
  })

  let body: unknown
  try {
    body = await res.json()
  } catch {
    body = null
  }

  if (!res.ok) {
    const message =
      typeof body === 'object' &&
      body !== null &&
      'message' in body &&
      typeof (body as Record<string, unknown>).message === 'string'
        ? (body as Record<string, string>).message
        : `Request failed with status ${res.status}`

    if (res.status === 401) {
      clearTokens()
      redirectToLogin()
    }

    throw new ApiError(res.status, message, body)
  }

  return body as T
}

export function redirectToLogin(): void {
  if (typeof window === 'undefined') return
  const callbackUrl = `${window.location.origin}/callback`
  const base = import.meta.env.VITE_INTERDOTZ_LOGIN_URL ?? 'http://localhost:3000'
  const url = new URL('/login', base)
  url.searchParams.set('client_id', import.meta.env.VITE_CLIENT_ID ?? 'cilcash')
  url.searchParams.set('redirect_url', callbackUrl)
  window.location.replace(url.toString())
}
