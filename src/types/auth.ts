export interface LoginCredentials {
  username: string
  password: string
  tenant?: string
}

export interface AuthUser {
  userId: number
  username: string
  authenticated: boolean
  officeId: number
  officeName: string
  roles: { id: number; name: string; description: string }[]
  permissions: string[]
  base64EncodedAuthenticationKey: string
}

export interface AuthState {
  user: AuthUser | null
  token: string | null
  loading: boolean
  error: string | null
}