import { z } from 'zod'

import { apiClient } from '@/api/client'
import { ApiError } from '@/api/errors'
import { getAccessToken, invalidateSession } from './auth.session'

import {
  loginSchema,
  loginResponseSchema,
  profileResponseSchema,
  registerAccountSchema,
  registerResponseSchema,
  changePasswordSchema,
  accountStatusSchema,
} from './auth.schemas'

import type {
  LoginInput,
  LoginResponse,
  AuthUser,
  RegisterAccountInput,
  RegisterResponse,
  ChangePasswordInput,
  AccountStatusInput,
} from './auth.types'

function parseInput<T>(
  schema: z.ZodType<T>,
  value: unknown,
): T {
  const result = schema.safeParse(value)

  if (!result.success) {
    throw new ApiError({
      kind: 'validation',
      status: null,
      message: 'Please check the submitted information.',
      fieldErrors: result.error.issues.map((issue) => ({
        field: issue.path.map(String).join('.'),
        message: issue.message,
      })),
      retryable: false,
    })
  }

  return result.data
}

function parseResponse<T>(
  schema: z.ZodType<T>,
  value: unknown,
): T {
  const result = schema.safeParse(value)

  if (!result.success) {
    throw new ApiError({
      kind: 'unknown',
      status: null,
      message: 'The server returned an unexpected response.',
      fieldErrors: [],
      retryable: false,
    })
  }

  return result.data
}

function requireNoContent(status: number): void {
  if (status !== 204) {
    throw new ApiError({
      kind: 'unknown',
      status,
      message: 'The server returned an unexpected response.',
      fieldErrors: [],
      retryable: false,
    })
  }
}

export async function login(
  input: LoginInput,
  signal?: AbortSignal,
): Promise<LoginResponse> {
  const payload = parseInput(loginSchema, input)

  const response = await apiClient.post<unknown>(
    '/auth/login',
    payload,
    { signal },
  )

  return parseResponse(
    loginResponseSchema,
    response.data,
  )
}

export async function getProfile(
  signal?: AbortSignal,
): Promise<AuthUser> {
  const response = await apiClient.get<unknown>(
    '/auth/me',
    { signal },
  )

  return parseResponse(
    profileResponseSchema,
    response.data,
  ).user
}

export async function registerAccount(
  input: RegisterAccountInput,
): Promise<RegisterResponse> {
  const payload = parseInput(
    registerAccountSchema,
    input,
  )

  const response = await apiClient.post<unknown>(
    '/auth/register',
    payload,
  )

  return parseResponse(
    registerResponseSchema,
    response.data,
  )
}

export async function changePassword(
  input: ChangePasswordInput,
): Promise<void> {
  const payload = parseInput(
    changePasswordSchema,
    input,
  )

  const token = getAccessToken()

  const response = await apiClient.patch(
    '/accounts/password',
    payload,
  )

  requireNoContent(response.status)

  if (token) {
    invalidateSession(token, 'password-changed')
  }
}

export async function updateAccountStatus(
  userId: string,
  input: AccountStatusInput,
): Promise<void> {
  const id = parseInput(z.uuid(), userId)

  const payload = parseInput(
    accountStatusSchema,
    input,
  )

  const response = await apiClient.patch(
    `/accounts/${id}/status`,
    payload,
  )

  requireNoContent(response.status)
}

export const authService = {
  login,
  getProfile,
  registerAccount,
  changePassword,
  updateAccountStatus,
}
