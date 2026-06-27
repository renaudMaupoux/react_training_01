import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Assignment } from '../types'

interface TodoContextType {
  allTodos: Assignment[]
  todos: Assignment[]
  inputValue: string
  listTags: string[]

  setInputValue: (value: string) => void
  addTodo: () => void
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
  todosFilterTag: (tag: string) => void
}

const TodoContext = createContext<TodoContextType | undefined>(undefined)

export function TodoProvider({ children }: { children: ReactNode }) {
  const [allTodos, setAllTodos] = useState<Assignment[]>([])
  const [todos, setTodos] = useState<Assignment[]>([])
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    const retrieveData = async () => {
      try {
        const response = await fetch('http://localhost:3001/assignments')
        const data = await response.json()
        setAllTodos(data)
        setTodos(data)
      } catch (error) {
        console.error('Erreur lors de la récupération des données :', error)
      }
    }

    retrieveData()
  }, [])

  const listTags = ['all', ...new Set(allTodos.flatMap(todo => todo.tags))]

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

  const todosFilterTag = (tag: string) => {
    if (tag === 'all') {
      setTodos(allTodos)
    } else {
      const filteredTodos = allTodos.filter(todo => todo.tags.includes(tag))
      setTodos(filteredTodos)
    }
  }

  return (
    <TodoContext.Provider
      value={{
        allTodos,
        todos,
        inputValue,
        listTags,
        setInputValue,
        addTodo,
        toggleTodo,
        deleteTodo,
        todosFilterTag
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}

export function useTodo() {
  const context = useContext(TodoContext)
  if (context === undefined) {
    throw new Error('useTodo doit être utilisé dans un TodoProvider')
  }
  return context
}
