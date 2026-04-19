const KEYS = {
  accessToken: 'auth.access_token',
  refreshToken: 'auth.refresh_token',
  tokenType: 'auth.token_type',
} as const

export interface TokenSet {
  access_token: string
  refresh_token: string
  token_type: string
}

export function saveTokens(tokens: TokenSet): void {
  localStorage.setItem(KEYS.accessToken, tokens.access_token)
  localStorage.setItem(KEYS.refreshToken, tokens.refresh_token)
  localStorage.setItem(KEYS.tokenType, tokens.token_type)
}

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(KEYS.accessToken)
}

export function getAuthHeader(): string | null {
  if (typeof window === 'undefined') return null
  const token = localStorage.getItem(KEYS.accessToken)?.trim()
  if (!token || token === 'undefined' || token === 'null') return null

  const rawType = localStorage.getItem(KEYS.tokenType)?.trim()
  const invalidType = !rawType || rawType === 'undefined' || rawType === 'null'
  const type = invalidType ? 'Bearer' : rawType

  return `${type} ${token}`
}

export function clearTokens(): void {
  if (typeof window === 'undefined') return
  Object.values(KEYS).forEach((key) => localStorage.removeItem(key))
}

export function isAuthenticated(): boolean {
  const token = getAccessToken()
  return !!token && token !== 'undefined' && token !== 'null'
}
