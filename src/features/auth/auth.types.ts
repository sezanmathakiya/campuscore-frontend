import type { z } from 'zod'

import type {
  userRoleSchema,
  registrableRoleSchema,
  authUserSchema,
  loginSchema,
  loginResponseSchema,
  profileResponseSchema,
  registerAccountSchema,
  registeredAccountSchema,
  registerResponseSchema,
  changePasswordSchema,
  accountStatusSchema,
} from './auth.schemas'

export type UserRole = z.infer<typeof userRoleSchema>

export type RegistrableRole = z.infer<
  typeof registrableRoleSchema
>

export type AuthUser = z.infer<typeof authUserSchema>

export type LoginInput = z.infer<typeof loginSchema>

export type LoginResponse = z.infer<
  typeof loginResponseSchema
>

export type ProfileResponse = z.infer<
  typeof profileResponseSchema
>

export type RegisterAccountInput = z.infer<
  typeof registerAccountSchema
>

export type RegisteredAccount = z.infer<
  typeof registeredAccountSchema
>

export type RegisterResponse = z.infer<
  typeof registerResponseSchema
>

export type ChangePasswordInput = z.infer<
  typeof changePasswordSchema
>

export type AccountStatusInput = z.infer<
  typeof accountStatusSchema
>
