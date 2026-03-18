import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const getHeaders = (headers: Headers) => {
  const token  = localStorage.getItem('wayabankToken')
  const tenant = localStorage.getItem('wayabankTenant') || 'default'
  headers.set('Fineract-Platform-TenantId', tenant)
  headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Basic ${token}`)
  return headers
}

const getServer = () =>
  localStorage.getItem('wayabankServer') || 'http://localhost:8443'

export const clientsApi = createApi({
  reducerPath: 'clientsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '', prepareHeaders: getHeaders }),
  endpoints: (builder) => ({

    // GET /clients — for client search dropdown
    getClients: builder.query<{ totalFilteredRecords: number; pageItems: any[] }, { displayName?: string }>({
      query: ({ displayName } = {}) => {
        const params = displayName ? `?displayName=${displayName}` : ''
        return { url: `${getServer()}/fineract-provider/api/v1/clients${params}` }
      },
    }),

    // GET /staff — for loan officer dropdown
    getStaff: builder.query<any[], void>({
      query: () => ({
        url: `${getServer()}/fineract-provider/api/v1/staff?isLoanOfficer=true`,
      }),
    }),

    // GET /loanproducts — for product dropdown
    getLoanProducts: builder.query<any[], void>({
      query: () => ({
        url: `${getServer()}/fineract-provider/api/v1/loanproducts`,
      }),
    }),

  }),
})

export const {
  useGetClientsQuery,
  useGetStaffQuery,
  useGetLoanProductsQuery,
} = clientsApi