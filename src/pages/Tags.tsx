import { useTodo } from '../context/TodoContext'
import Navigation from '../components/Navigation'
import '../styles/Tags.css'

function Tags() {
  const { allTodos, listTags } = useTodo()

  // Compter les tâches par tag
  const tagStats = listTags
    .filter(tag => tag !== 'all')
    .map(tag => ({
      tag,
      count: allTodos.filter(todo => todo.tags.includes(tag)).length,
      completed: allTodos.filter(todo => todo.tags.includes(tag) && todo.completed).length
    }))
    .sort((a, b) => b.count - a.count)

  return (
    <div className="app">
      <Navigation />
      <h1>🏷️ Gestion des Tags</h1>

      <div className="tags-content">
        {tagStats.length === 0 ? (
          <div className="empty-message">
            <p>Aucun tag disponible pour le moment</p>
            <p className="hint">Ajoutez des tags à vos tâches pour les voir ici</p>
          </div>
        ) : (
          <div className="tags-grid">
            {tagStats.map(({ tag, count, completed }) => (
              <div key={tag} className="tag-card">
                <div className="tag-header">
                  <span className="tag-name">{tag}</span>
                  <span className="tag-count">{count}</span>
                </div>
                <div className="tag-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${count > 0 ? (completed / count) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <p className="tag-completion">
                    {completed}/{count} complétées
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Tags
