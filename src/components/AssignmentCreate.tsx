import type { Assignment } from '../types'


interface AssignmentCreateProps {
  
  handleKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  inputValue: string;
  addTodo: () => void;
}

function AssignmentCreate({  handleKeyPress, setInputValue, inputValue, addTodo }: AssignmentCreateProps) {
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



