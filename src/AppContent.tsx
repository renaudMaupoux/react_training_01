import './App.css'
import { useTodo } from './context/TodoContext'
import AssignmentList from './components/AssignmentList'
import AssignmentCreate from './components/AssignmentCreate'
import AssignmentTags from './components/AssignmentTags'

function AppContent() {
  const { todos } = useTodo()

  return (
    <div className="app">
      <h1>📝 Ma Todo List</h1>

      <AssignmentCreate />

      <AssignmentTags />
      <div className="todos-container">
        {todos.length === 0 ? (
          <p className="empty-message">Aucune tâche pour le moment 🎉</p>
        ) : (
          <ul className="todos-list">
            <AssignmentList />
          </ul>
        )}
      </div>

      <div className="stats">
        <p>Total: {todos.length} | Terminées: {todos.filter(t => t.completed).length}</p>
      </div>
    </div>
  )
}

export default AppContent
