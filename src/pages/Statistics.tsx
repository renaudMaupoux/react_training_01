import { useTodo } from '../context/TodoContext'
import Navigation from '../components/Navigation'
import '../styles/Statistics.css'

function Statistics() {
  const { todos, allTodos } = useTodo()

  const completedCount = todos.filter(t => t.completed).length
  const completionRate = todos.length > 0
    ? Math.round((completedCount / todos.length) * 100)
    : 0

  const allCompletedCount = allTodos.filter(t => t.completed).length
  const allCompletionRate = allTodos.length > 0
    ? Math.round((allCompletedCount / allTodos.length) * 100)
    : 0

  return (
    <div className="app">
      <Navigation />
      <h1>📊 Statistiques</h1>

      <div className="stats-container">
        <div className="stat-card">
          <h2>Total des tâches</h2>
          <p className="stat-number">{allTodos.length}</p>
        </div>

        <div className="stat-card">
          <h2>Tâches complétées</h2>
          <p className="stat-number">{allCompletedCount}</p>
        </div>

        <div className="stat-card">
          <h2>Taux de complètion global</h2>
          <p className="stat-number">{allCompletionRate}%</p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${allCompletionRate}%` }}
            ></div>
          </div>
        </div>

        <div className="stat-card">
          <h2>Tâches restantes</h2>
          <p className="stat-number">{allTodos.length - allCompletedCount}</p>
        </div>
      </div>

      <div className="filtered-stats">
        <h2>Statistiques des tâches filtrées</h2>
        <div className="stat-grid">
          <div className="stat-item">
            <span>Filtrées:</span>
            <strong>{todos.length}</strong>
          </div>
          <div className="stat-item">
            <span>Complétées:</span>
            <strong>{completedCount}</strong>
          </div>
          <div className="stat-item">
            <span>Taux:</span>
            <strong>{completionRate}%</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statistics
