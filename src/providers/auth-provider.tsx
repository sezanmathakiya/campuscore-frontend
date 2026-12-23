import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import type { ReactNode } from 'react'

import { ApiError } from '@/api/errors'
import { queryClient } from '@/lib/query-client'

import {
  AuthContext,
} from '@/features/auth/auth.context'

import {
  authService,
} from '@/features/auth/auth.service'

import {
  clearSession,
  getAccessToken,
  getSessionSnapshot,
  setSession,
  subscribeToSession,
} from '@/features/auth/auth.session'

import type {
  LoginInput,
  UserRole,
} from '@/features/auth/auth.types'

interface AuthProviderProps {
  children: ReactNode
}

function cancelledLogin(): ApiError {
  return new ApiError({
    kind: 'cancelled',
    status: null,
    message: 'The login request was cancelled.',
    fieldErrors: [],
    retryable: false,
  })
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const session = useSyncExternalStore(
    subscribeToSession,
    getSessionSnapshot,
    getSessionSnapshot,
  )

  const [isAuthenticating, setIsAuthenticating] =
    useState(false)

  const loginController =
    useRef<AbortController | null>(null)

  useEffect(() => {
    const unsubscribe = subscribeToSession(() => {
      if (!getSessionSnapshot().user) {
        void queryClient.cancelQueries()
        queryClient.clear()
      }
    })

    function checkExpiry() {
      getAccessToken()
    }

    window.addEventListener('focus', checkExpiry)

    document.addEventListener(
      'visibilitychange',
      checkExpiry,
    )

    return () => {
      unsubscribe()

      loginController.current?.abort()
      loginController.current = null

      window.removeEventListener(
        'focus',
        checkExpiry,
      )

      document.removeEventListener(
        'visibilitychange',
        checkExpiry,
      )
    }
  }, [])

  const login = useCallback(
    async (input: LoginInput) => {
      loginController.current?.abort()

      const controller = new AbortController()

      loginController.current = controller

      setIsAuthenticating(true)

      try {
        clearSession('logout')

        await queryClient.cancelQueries()
        queryClient.clear()

        if (controller.signal.aborted) {
          throw cancelledLogin()
        }

        const requestedAt = Date.now()

        const response = await authService.login(
          input,
          controller.signal,
        )

        if (
          controller.signal.aborted ||
          loginController.current !== controller
        ) {
          throw cancelledLogin()
        }

        setSession(response, requestedAt)

        if (!getAccessToken()) {
          throw new ApiError({
            kind: 'authentication',
            status: null,
            message: 'The session has expired. Please sign in again.',
            fieldErrors: [],
            retryable: false,
          })
        }

        return response.user
      } finally {
        if (loginController.current === controller) {
          loginController.current = null
          setIsAuthenticating(false)
        }
      }
    },
    [],
  )

  const logout = useCallback(() => {
    loginController.current?.abort()
    loginController.current = null

    setIsAuthenticating(false)
    clearSession('logout')

    void queryClient.cancelQueries()
    queryClient.clear()
  }, [])

  const hasRole = useCallback(
    (...roles: UserRole[]) =>
      session.user !== null &&
      roles.includes(session.user.role),
    [session.user],
  )

  const value = useMemo(
    () => ({
      user: session.user,
      role: session.user?.role ?? null,
      isAuthenticated: session.user !== null,
      isAuthenticating,
      expiresAt: session.expiresAt,
      endReason: session.endReason,
      login,
      logout,
      hasRole,
    }),
    [
      session,
      isAuthenticating,
      login,
      logout,
      hasRole,
    ],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
