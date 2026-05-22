import { useState, useEffect } from 'react'
import './App.css'
import type { Assignment } from './schemas'
import { AssignmentSchema } from './schemas'
import { z } from 'zod'
import AssignmentList from './components/AssignmentList'
import AssignmentCreate from './components/AssignmentCreate'
import AssignmentTags from './components/AssignmentTags'

function App() {
  const [allTodos, setAllTodos] = useState<Assignment[]>([])
  const [todos, setTodos] = useState<Assignment[]>([])
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    const retrieveData = async () => {
      try {
        const response = await fetch('http://localhost:3001/assignments')
        const data = await response.json()

        // Valider les données reçues de l'API avec Zod
        const assignments = z.array(AssignmentSchema).parse(data)
        setAllTodos(assignments)
        setTodos(assignments)
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error('Erreur de validation des données :', error.issues)
        } else {
          console.error('Erreur lors de la récupération des données :', error)
        }
      }
    }

    retrieveData()
  }, [])

  const listTags = ['all',...new Set(allTodos.flatMap(todo => todo.tags))]
  const addTodo = () => {
    if (inputValue.trim() === '') return
    const newTodo: Assignment = {
      id: Date.now(),
      title: inputValue,
      completed: false,
      tags: []
    }
    setAllTodos([...allTodos, newTodo])
    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const toggleTodo = (id: number) => {
    setAllTodos(allTodos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setAllTodos(allTodos.filter(todo => todo.id !== id))
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }
  const todosFilterTag = (tag: string) => {
    if (tag === 'all') {
      setTodos(allTodos)
    } else {
      const filteredTodos = allTodos.filter(todo => todo.tags.includes(tag))
      setTodos(filteredTodos)
    }
  }

  return (
    <div className="app">
      <h1>📝 Ma Todo List</h1>
      
      <AssignmentCreate 
        handleKeyPress={handleKeyPress}
        setInputValue={setInputValue}
        inputValue={inputValue} 
        addTodo={addTodo}
      />

      <AssignmentTags 
        listTags={listTags}
        onTagClick={(tag) => todosFilterTag(tag)} 
      />
      <div className="todos-container">
        {todos.length === 0 ? (
          <p className="empty-message">Aucune tâche pour le moment 🎉</p>
        ) : (
          <ul className="todos-list">
         <AssignmentList 
          todos={todos}
          toggleTodo={toggleTodo} 
          deleteTodo={deleteTodo}  
          />
          </ul>
        )}
      </div>

      <div className="stats">
        <p>Total: {todos.length} | Terminées: {todos.filter(t => t.completed).length}</p>
      </div>
    </div>
  )
}

export default App
