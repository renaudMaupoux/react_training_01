import { useTodo } from '../context/TodoContext'

function AssignmentCreate() {
  const { inputValue, setInputValue, addTodo } = useTodo()

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="todos-container">
      <div className="input-container">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ajouter une nouvelle tâche..."
          className="todo-input"
        />
        <button onClick={addTodo} className="add-button">
          Ajouter
        </button>
      </div>
    </div>
  )
}

export default AssignmentCreate

