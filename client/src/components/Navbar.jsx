import { Link } from 'react-router-dom'

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link className="brand" to="/dashboard">
        Smart Study Planner
      </Link>
      <div className="nav-actions">
        <span>Hello, {user?.name || 'Student'}</span>
        <button className="button secondary" type="button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
