export type ApiErrorKind =
  | 'validation'
  | 'authentication'
  | 'forbidden'
  | 'not-found'
  | 'conflict'
  | 'payload-too-large'
  | 'unsupported-media'
  | 'rate-limit'
  | 'server'
  | 'network'
  | 'timeout'
  | 'cancelled'
  | 'unknown'

export interface ApiFieldError {
  field: string
  message: string
}

export interface ApiErrorDetails {
  kind: ApiErrorKind
  status: number | null
  message: string
  fieldErrors: ApiFieldError[]
  retryable: boolean
}

export interface ApiSuccessResponse {
  success: true
  message?: string
}

export interface ApiPagination {
  page: number
  limit: number
  total: number
}
