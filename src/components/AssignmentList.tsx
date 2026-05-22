import type { AssignmentListProps } from '../schemas'
import Assignments from './Assignments'

function AssignmentList({ todos, toggleTodo, deleteTodo }: AssignmentListProps) {
  return (
    <div className="todos-container">
      {todos.length === 0 ? (
        <p className="empty-message">Aucune tâche pour le moment 🎉</p>
      ) : (
        <ul className="todos-list">
         <Assignments 
          todos={todos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
         />
        </ul>
      )}
    </div>
  )
}

export default AssignmentList
