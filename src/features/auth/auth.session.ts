import type {
  AuthUser,
  LoginResponse,
} from './auth.types'

export type SessionEndReason =
  | 'logout'
  | 'expired'
  | 'invalid-session'
  | 'password-changed'

interface ActiveSession {
  token: string
  user: AuthUser
  expiresAt: number
}

export interface SessionSnapshot {
  user: AuthUser | null
  expiresAt: number | null
  endReason: SessionEndReason | null
}

let activeSession: ActiveSession | null = null

let snapshot: SessionSnapshot = {
  user: null,
  expiresAt: null,
  endReason: null,
}

let expiryTimer: ReturnType<typeof setTimeout> | undefined

const listeners = new Set<() => void>()

function notify(): void {
  for (const listener of listeners) {
    listener()
  }
}

function stopExpiryTimer(): void {
  if (expiryTimer !== undefined) {
    clearTimeout(expiryTimer)
    expiryTimer = undefined
  }
}

export function clearSession(
  reason: SessionEndReason = 'logout',
): void {
  stopExpiryTimer()
  activeSession = null

  snapshot = {
    user: null,
    expiresAt: null,
    endReason: reason,
  }

  notify()
}

export function setSession(
  response: LoginResponse,
  requestedAt = Date.now(),
): void {
  const expiresAt =
    requestedAt +
    Math.min(response.expiresIn, 3600) * 1000

  if (expiresAt <= Date.now()) {
    clearSession('expired')
    return
  }

  stopExpiryTimer()

  activeSession = {
    token: response.token,
    user: response.user,
    expiresAt,
  }

  snapshot = {
    user: response.user,
    expiresAt,
    endReason: null,
  }

  expiryTimer = setTimeout(
    () => clearSession('expired'),
    expiresAt - Date.now(),
  )

  notify()
}

export function getAccessToken(): string | null {
  if (!activeSession) {
    return null
  }

  if (activeSession.expiresAt <= Date.now()) {
    clearSession('expired')
    return null
  }

  return activeSession.token
}

export function invalidateSession(
  expectedToken: string,
  reason: SessionEndReason,
): void {
  if (activeSession?.token === expectedToken) {
    clearSession(reason)
  }
}

export function getSessionSnapshot(): SessionSnapshot {
  return snapshot
}

export function subscribeToSession(
  listener: () => void,
): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}
