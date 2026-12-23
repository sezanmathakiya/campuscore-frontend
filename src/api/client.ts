import axios from 'axios'

import { env } from '@/config/env'
import {
  getAccessToken,
  invalidateSession,
} from '@/features/auth/auth.session'

import { normalizeApiError } from './errors'

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  withCredentials: false,
  allowAbsoluteUrls: false,
  headers: {
    Accept: 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const path = (config.url ?? '').split('?')[0]
  const method = config.method?.toLowerCase()

  const isPublic =
    (path === '/auth/login' && method === 'post') ||
    (path === '/health' && method === 'get')

  config.headers.delete('Authorization')

  if (!isPublic) {
    const token = getAccessToken()

    if (token) {
      config.headers.set(
        'Authorization',
        `Bearer ${token}`,
      )
    }
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,

  (error: unknown) => {
    const normalized = normalizeApiError(error)

    if (
      axios.isAxiosError(error) &&
      normalized.status === 401
    ) {
      const header =
        error.config?.headers.get('Authorization')

      const invalidSessionMessages = [
        'Authentication required',
        'Invalid or expired token',
        'Invalid session',
      ]

      if (
        typeof header === 'string' &&
        header.startsWith('Bearer ') &&
        invalidSessionMessages.includes(
          normalized.message,
        )
      ) {
        invalidateSession(
          header.slice(7),
          'invalid-session',
        )
      }
    }

    return Promise.reject(normalized)
  },
)
