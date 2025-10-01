import TodoCard from "./TodoCard"

export default function TodoList({ todos, deleteTodo }) {
  return (
    <ul className="main">
      {todos.map((todo, index) => (
        <TodoCard key={index} onDelete={() => deleteTodo(index)}>
          <p>{todo}</p>
        </TodoCard>
      ))}
    </ul>
  )
}
