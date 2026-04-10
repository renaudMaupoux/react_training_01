import type { Assignment } from '../types'
import Assignments from './Assignments'

interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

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
