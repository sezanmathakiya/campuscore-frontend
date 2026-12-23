import { QueryClient } from '@tanstack/react-query'

import { normalizeApiError } from '@/api/errors'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,

      retry: (failureCount, error) => {
        const normalized = normalizeApiError(error)

        return failureCount < 1 && normalized.retryable
      },

      retryDelay: 1000,

      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      refetchOnMount: true,

      networkMode: 'online',
    },

    mutations: {
      retry: false,
      networkMode: 'online',
    },
  },
})
