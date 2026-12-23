import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ token }) {
  return token ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
