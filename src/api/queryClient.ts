import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './recipes.ts'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      // Retrying won't fix a 4xx response (e.g. a recipe that doesn't exist)
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status < 500) return false
        return failureCount < 2
      },
    },
  },
})