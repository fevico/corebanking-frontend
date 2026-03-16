import { useAppSelector } from '@/hooks/useAppDispatch'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
  const { user } = useAppSelector((state) => state.auth)

  // If no user in Redux store → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // If user exists → render the child route
  return <Outlet />
}

export default ProtectedRoute