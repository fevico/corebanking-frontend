// import { configureStore } from '@reduxjs/toolkit'
// import { setupListeners } from '@reduxjs/toolkit/query'
// import authReducer from '../features/auth/authSlice'
// import { authApi } from '../services/authApi'

// export const store = configureStore({
//   reducer: {
//     auth:                authReducer,
//     [authApi.reducerPath]: authApi.reducer,  // RTK Query needs its own reducer slot
//   },
//   // RTK Query requires its middleware for caching + invalidation to work
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(authApi.middleware),
// })

// // Enables refetchOnFocus and refetchOnReconnect behaviours
// setupListeners(store.dispatch)

// export type RootState  = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch



import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import authReducer    from '@/features/auth/authSlice'
import { authApi }    from '@/services/authApi'
import { loansApi } from '@/services/loansApi'
import { clientsApi } from '@/services/clientApi'

export const store = configureStore({
  reducer: {
    auth:                   authReducer,
    [authApi.reducerPath]:  authApi.reducer,
    [loansApi.reducerPath]: loansApi.reducer,  // ← add this
    [clientsApi.reducerPath]:  clientsApi.reducer,           // ← add this
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(loansApi.middleware)            // ← add this
      .concat(clientsApi.middleware)                       // ← add this
})

setupListeners(store.dispatch)

export type RootState   = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch