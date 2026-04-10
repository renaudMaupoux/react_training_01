import type { Assignment } from '../types'

interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}


function Assignments({ todos, toggleTodo, deleteTodo }: AssignmentListProps) {
  return (
    <>
      {Array.isArray(todos) && todos.map(todo => (
        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="todo-checkbox"
          />
          <span className="todo-text">{todo.title}</span>
          <div className="todo-tags">
            {todo.tags.map(tag => (
              <span key={tag} className="todo-tag">{tag}</span>
            ))}
          </div>
          <button 
            onClick={() => deleteTodo(todo.id)} 
            className="delete-button"
          >
            ✕
          </button>
        </li>
      ))}
    </>
  );
}

export default Assignments



