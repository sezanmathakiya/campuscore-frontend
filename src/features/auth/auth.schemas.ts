import { z } from 'zod'

function passwordBytes(value: string): number {
  return new TextEncoder().encode(value).length
}

export const userRoleSchema = z.enum([
  'admin',
  'faculty',
  'student',
])

export const registrableRoleSchema = z.enum([
  'faculty',
  'student',
])

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .email('Invalid email address')

export const loginPasswordSchema = z
  .string()
  .min(1, 'Password is required')
  .refine(
    (value) => passwordBytes(value) <= 72,
    'Password is too long',
  )

export const newPasswordSchema = z
  .string()
  .min(12, 'Password must contain at least 12 characters')
  .refine(
    (value) => passwordBytes(value) <= 72,
    'Password must not exceed 72 bytes',
  )

export const loginSchema = z
  .object({
    email: emailSchema,
    password: loginPasswordSchema,
  })
  .strict()

export const authUserSchema = z.object({
  id: z.uuid(),
  username: z.string().min(1),
  email: z.email(),
  role: userRoleSchema,
  college_id: z.uuid(),
})

export const loginResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  token: z.string().min(1),
  expiresIn: z.number().int().positive(),
  user: authUserSchema,
})

export const profileResponseSchema = z.object({
  success: z.literal(true),
  user: authUserSchema,
})

export const registerAccountSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, 'Username must contain at least 3 characters')
      .max(50, 'Username is too long'),

    email: emailSchema,
    password: newPasswordSchema,
    role: registrableRoleSchema,
  })
  .strict()

export const registeredAccountSchema = z.object({
  id: z.uuid(),
  username: z.string(),
  email: z.email(),
  role: registrableRoleSchema,
})

export const registerResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  user: registeredAccountSchema,
})

export const changePasswordSchema = z
  .object({
    current: z
      .string()
      .min(1, 'Current password is required')
      .max(72),

    password: newPasswordSchema,
  })
  .strict()

export const accountStatusSchema = z
  .object({
    active: z.boolean(),
  })
  .strict()
