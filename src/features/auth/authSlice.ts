import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { AuthState, AuthUser } from '../../types/auth'

// RTK Query handles the API call
// This slice just stores the result (user + token)
const savedUser  = localStorage.getItem('wayabankUser')
const savedToken = localStorage.getItem('wayabankToken')

const initialState: AuthState = {
  user:    savedUser ? JSON.parse(savedUser) : null,
  token:   savedToken || null,
  loading: false,
  error:   null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Called manually after successful login from the component
    setCredentials(state, action: PayloadAction<AuthUser>) {
      state.user  = action.payload
      state.token = action.payload.base64EncodedAuthenticationKey
      localStorage.setItem('wayabankToken', action.payload.base64EncodedAuthenticationKey)
      localStorage.setItem('wayabankUser',  JSON.stringify(action.payload))
    },
    logout(state) {
      state.user  = null
      state.token = null
      localStorage.removeItem('wayabankToken')
      localStorage.removeItem('wayabankUser')
    },
  },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer