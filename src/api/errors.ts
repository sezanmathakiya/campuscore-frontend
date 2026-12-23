import axios from 'axios'

import type {
  ApiErrorDetails,
  ApiErrorKind,
  ApiFieldError,
} from '@/types/api'

type ErrorPolicy = {
  kind: ApiErrorKind
  message: string
  retryable: boolean
}

const statusPolicies: Record<number, ErrorPolicy> = {
  400: {
    kind: 'validation',
    message: 'Please check the submitted information.',
    retryable: false,
  },
  401: {
    kind: 'authentication',
    message: 'Authentication is required.',
    retryable: false,
  },
  403: {
    kind: 'forbidden',
    message: 'You do not have permission to perform this action.',
    retryable: false,
  },
  404: {
    kind: 'not-found',
    message: 'The requested resource was not found.',
    retryable: false,
  },
  409: {
    kind: 'conflict',
    message: 'The request conflicts with existing data.',
    retryable: false,
  },
  413: {
    kind: 'payload-too-large',
    message: 'The file or request is too large.',
    retryable: false,
  },
  415: {
    kind: 'unsupported-media',
    message: 'This file format is not supported.',
    retryable: false,
  },
  429: {
    kind: 'rate-limit',
    message: 'Too many requests. Please try again later.',
    retryable: false,
  },
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  )
}

function getMessage(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined
  }

  const message = value.trim()

  if (!message) {
    return undefined
  }

  return message.slice(0, 500)
}

function getFieldErrors(data: unknown): ApiFieldError[] {
  if (!isRecord(data)) {
    return []
  }

  const errors: ApiFieldError[] = []

  if (Array.isArray(data.errors)) {
    for (const item of data.errors) {
      if (!isRecord(item)) {
        continue
      }

      const message = getMessage(item.message)

      if (typeof item.field === 'string' && message) {
        errors.push({
          field: item.field,
          message,
        })
      }
    }
  }

  if (Array.isArray(data.issues)) {
    for (const item of data.issues) {
      if (!isRecord(item)) {
        continue
      }

      const message = getMessage(item.message)

      if (!message) {
        continue
      }

      const field = Array.isArray(item.path)
        ? item.path
            .filter(
              (part): part is string | number =>
                typeof part === 'string' ||
                typeof part === 'number',
            )
            .join('.')
        : ''

      errors.push({ field, message })
    }
  }

  return errors.filter(
    (item, index, all) =>
      all.findIndex(
        (other) =>
          other.field === item.field &&
          other.message === item.message,
      ) === index,
  )
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status: number | null
  readonly fieldErrors: ApiFieldError[]
  readonly retryable: boolean

  constructor(details: ApiErrorDetails) {
    super(details.message)

    this.name = 'ApiError'
    this.kind = details.kind
    this.status = details.status
    this.fieldErrors = details.fieldErrors
    this.retryable = details.retryable
  }
}

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error
  }

  if (axios.isCancel(error)) {
    return new ApiError({
      kind: 'cancelled',
      status: null,
      message: 'The request was cancelled.',
      fieldErrors: [],
      retryable: false,
    })
  }

  if (axios.isAxiosError<unknown>(error)) {
    if (
      error.code === 'ECONNABORTED' ||
      error.code === 'ETIMEDOUT'
    ) {
      return new ApiError({
        kind: 'timeout',
        status: null,
        message: 'The request timed out. Please try again.',
        fieldErrors: [],
        retryable: true,
      })
    }

    if (!error.response && error.request) {
      return new ApiError({
        kind: 'network',
        status: null,
        message: 'Unable to connect to the server. Check your connection.',
        fieldErrors: [],
        retryable: true,
      })
    }

    if (error.response) {
      const { status, data } = error.response

      const policy: ErrorPolicy =
        status >= 500
          ? {
              kind: 'server',
              message: 'A server error occurred. Please try again later.',
              retryable: [502, 503, 504].includes(status),
            }
          : statusPolicies[status] ?? {
              kind: 'unknown',
              message: 'The request could not be completed.',
              retryable: false,
            }

      const backendMessage =
        status < 500 &&
        status >= 400 &&
        isRecord(data)
          ? getMessage(data.message)
          : undefined

      return new ApiError({
        kind: policy.kind,
        status,
        message: backendMessage ?? policy.message,
        fieldErrors: status === 400 ? getFieldErrors(data) : [],
        retryable: policy.retryable,
      })
    }
  }

  return new ApiError({
    kind: 'unknown',
    status: null,
    message: 'An unexpected error occurred.',
    fieldErrors: [],
    retryable: false,
  })
}

export function getApiErrorMessage(error: unknown): string {
  return normalizeApiError(error).message
}
