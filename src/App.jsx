import { useState } from 'react'
import TodoList from './components/TodoList'
import TodoInput from './components/TodoInput'

function App() {
  const [todos, setTodos] = useState([])

  // Add todo
  const addTodo = (newTodo) => {
    if (newTodo.trim() === "") return
    setTodos([...todos, newTodo])
  }

  // Delete todo
  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <>
      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </>
  )
}

export default App
