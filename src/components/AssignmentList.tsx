import { useTodo } from '../context/TodoContext'
import Assignments from './Assignments'

function AssignmentList() {
  const { todos } = useTodo()

  return (
    <div className="todos-container">
      {todos.length === 0 ? (
        <p className="empty-message">Aucune tâche pour le moment 🎉</p>
      ) : (
        <ul className="todos-list">
          <Assignments />
        </ul>
      )}
    </div>
  )
}

export default AssignmentList
