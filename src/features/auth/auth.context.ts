import { createContext } from 'react'

import type {
  AuthUser,
  LoginInput,
  UserRole,
} from './auth.types'

import type {
  SessionEndReason,
} from './auth.session'

export interface AuthContextValue {
  user: AuthUser | null
  role: UserRole | null
  isAuthenticated: boolean
  isAuthenticating: boolean
  expiresAt: number | null
  endReason: SessionEndReason | null

  login: (input: LoginInput) => Promise<AuthUser>
  logout: () => void
  hasRole: (...roles: UserRole[]) => boolean
}

export const AuthContext =
  createContext<AuthContextValue | undefined>(undefined)
