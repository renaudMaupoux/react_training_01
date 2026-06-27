import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import '../styles/NotFound.css'

function NotFound() {
  return (
    <div className="app">
      <Navigation />
      <div className="not-found-container">
        <h1>404</h1>
        <h2>Page non trouvée</h2>
        <p>Désolé, la page que vous recherchez n'existe pas.</p>
        <Link to="/" className="btn-home">
          ← Retourner à l'accueil
        </Link>
      </div>
    </div>
  )
}

export default NotFound
