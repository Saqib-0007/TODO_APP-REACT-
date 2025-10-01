export default function TodoCard({ children, onDelete }) {
  return (
    <li className="todoItem">
      <div className="actionsContainer">
        {children}
      </div>
      <i className="fa-solid fa-pen-to-square"></i>
      <i
        className="fa-solid fa-trash"
        onClick={onDelete}
        style={{ cursor: "pointer", marginLeft: "10px" }}
      ></i>
    </li>
  )
}
