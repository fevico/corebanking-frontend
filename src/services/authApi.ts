import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { AuthUser, LoginCredentials } from '../types/auth'

// RTK Query automatically generates:
// - useLoginMutation hook
// - loading, error, isSuccess states
// - No axios needed for this

export const authApi = createApi({
  reducerPath: 'authApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '', // we override per-request below
    prepareHeaders: (headers) => {
      const tenant = localStorage.getItem('wayabankTenant') || 'default'
      const token  = localStorage.getItem('wayabankToken')

      headers.set('Fineract-Platform-TenantId', tenant)
      headers.set('Content-Type', 'application/json')

      if (token) {
        headers.set('Authorization', `Basic ${token}`)
      }

      return headers
    },
  }),

  endpoints: (builder) => ({

    // Login endpoint
    login: builder.mutation<AuthUser, LoginCredentials>({
      query: (credentials) => {
        const server = localStorage.getItem('wayabankServer') || 'http://localhost:8443'
        const tenant = localStorage.getItem('wayabankTenant') || 'default'

        return {
          url: `${server}/fineract-provider/api/v1/authentication?tenantIdentifier=${tenant}`,
          method: 'POST',
          body: {
            username: credentials.username,
            password: credentials.password,
          },
        }
      },
    }),

  }),
})

// Auto-generated hook — this is what you use in your component
export const { useLoginMutation } = authApi