import { z } from 'zod'

const envSchema = z.object({
  VITE_APP_NAME: z.string().min(1),
  VITE_APP_VERSION: z.string().min(1),
  VITE_API_BASE_URL: z.url({
    protocol: /^https?$/,
  }),
  VITE_API_TIMEOUT: z.coerce.number().int().positive(),
})

const result = envSchema.safeParse({
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
  VITE_APP_VERSION: import.meta.env.VITE_APP_VERSION,
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_API_TIMEOUT: import.meta.env.VITE_API_TIMEOUT,
})

if (!result.success) {
  console.error(
    'Invalid CampusCore environment configuration',
    result.error.issues,
  )

  throw new Error('Invalid environment configuration')
}

export const env = Object.freeze({
  appName: result.data.VITE_APP_NAME,
  appVersion: result.data.VITE_APP_VERSION,
  apiBaseUrl: result.data.VITE_API_BASE_URL.replace(/\/+$/, ''),
  apiTimeout: result.data.VITE_API_TIMEOUT,
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
})