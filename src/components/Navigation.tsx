import { Link, useLocation } from 'react-router-dom'
import '../styles/Navigation.css'

function Navigation() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          📝 TodoList
        </Link>
        <ul className="navbar-links">
          <li>
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              to="/statistics"
              className={`nav-link ${isActive('/statistics') ? 'active' : ''}`}
            >
              📊 Statistiques
            </Link>
          </li>
          <li>
            <Link
              to="/tags"
              className={`nav-link ${isActive('/tags') ? 'active' : ''}`}
            >
              🏷️ Tags
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
