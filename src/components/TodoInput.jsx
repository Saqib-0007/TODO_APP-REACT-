import { useState } from 'react'

export default function TodoInput({ addTodo }) {
  const [input, setInput] = useState("")

  const handleAdd = () => {
    addTodo(input)
    setInput("")
  }

  return (
    <header>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task"
      />
      <button onClick={handleAdd}>Add</button>
    </header>
  )
}
