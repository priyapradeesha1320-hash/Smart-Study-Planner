import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import SessionForm from './pages/SessionForm.jsx'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  const handleAuth = (authData) => {
    setToken(authData.token)
    setUser(authData.user)
  }

  const handleLogout = () => {
    setToken(null)
    setUser(null)
  }

  return (
    <>
      {token && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/login"
          element={
            token ? <Navigate to="/dashboard" replace /> : <Login onAuth={handleAuth} />
          }
        />
        <Route
          path="/register"
          element={
            token ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Register onAuth={handleAuth} />
            )
          }
        />
        <Route element={<ProtectedRoute token={token} />}>
          <Route path="/dashboard" element={<Dashboard token={token} />} />
          <Route path="/add" element={<SessionForm token={token} />} />
          <Route path="/edit/:id" element={<SessionForm token={token} />} />
        </Route>
        <Route path="*" element={<Navigate to={token ? '/dashboard' : '/login'} />} />
      </Routes>
    </>
  )
}

export default App
