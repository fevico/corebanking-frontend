import type { Loan, LoansResponse } from '@/types/loan.type'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const getServer = () =>
  localStorage.getItem('wayabankServer') || 'http://localhost:8443'

export const loansApi = createApi({
  reducerPath: 'loansApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '',
    prepareHeaders: (headers) => {
      const token  = localStorage.getItem('wayabankToken')
      const tenant = localStorage.getItem('wayabankTenant') || 'default'
      headers.set('Fineract-Platform-TenantId', tenant)
      headers.set('Content-Type', 'application/json')
      if (token) headers.set('Authorization', `Basic ${token}`)
      return headers
    },
  }),

  tagTypes: ['Loan', 'LoanProduct'],

  endpoints: (builder) => ({

    getLoans: builder.query<LoansResponse, { status?: string; clientId?: string }>({
      query: ({ status, clientId } = {}) => {
        const base   = `${getServer()}/fineract-provider/api/v1/loans`
        const params = new URLSearchParams()
        if (status)   params.append('status',   status)
        if (clientId) params.append('clientId', clientId)
        const qs = params.toString()
        return { url: qs ? `${base}?${qs}` : base }
      },
      providesTags: ['Loan'],
    }),

    getLoanById: builder.query<Loan, number>({
      query: (id) => ({
        url: `${getServer()}/fineract-provider/api/v1/loans/${id}`,
      }),
      providesTags: (_result, _error, id) => [{ type: 'Loan', id }],
    }),

    // ── Create loan ──────────────────────────────────────────────
    createLoan: builder.mutation<{ resourceId: number; loanId: number }, any>({
      query: (body) => ({
        url:    `${getServer()}/fineract-provider/api/v1/loans`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Loan'],
    }),

    // ── Execute command (approve/reject/disburse) ────────────────
    executeLoanCommand: builder.mutation<any,{ loanId: number; command: string; body?: any }>({
      query: ({ loanId, command, body = {} }) => ({
        url:    `${getServer()}/fineract-provider/api/v1/loans/${loanId}?command=${command}`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Loan'],
    }),

    // GET /loanproducts
getLoanProducts: builder.query<any[], void>({
  query: () => ({
    url: `${getServer()}/fineract-provider/api/v1/loanproducts`,
  }),
  providesTags: ['LoanProduct'],
}),

// GET /loanproducts/:id
getLoanProductById: builder.query<any, number>({
  query: (id) => ({
    url: `${getServer()}/fineract-provider/api/v1/loanproducts/${id}`,
  }),
  providesTags: (_result, _error, id) => [{ type: 'LoanProduct', id }],
}),

// POST /loanproducts
createLoanProduct: builder.mutation<{ resourceId: number }, any>({
  query: (body) => ({
    url:    `${getServer()}/fineract-provider/api/v1/loanproducts`,
    method: 'POST',
    body,
  }),
  invalidatesTags: ['LoanProduct'],
}),

// PUT /loanproducts/:id
updateLoanProduct: builder.mutation<{ resourceId: number }, { id: number; body: any }>({
  query: ({ id, body }) => ({
    url:    `${getServer()}/fineract-provider/api/v1/loanproducts/${id}`,
    method: 'PUT',
    body,
  }),
  invalidatesTags: ['LoanProduct'],
}),

  }),
})

export const {
  useGetLoansQuery,
  useGetLoanByIdQuery,
  useCreateLoanMutation,           // ← now exported
  useExecuteLoanCommandMutation,
    useGetLoanProductsQuery,        // ← add
  useGetLoanProductByIdQuery,     // ← add
  useCreateLoanProductMutation,   // ← add
  useUpdateLoanProductMutation,   // ← add
} = loansApi