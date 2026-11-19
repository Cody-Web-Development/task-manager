export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.completed ? "done" : ""}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
      />
      <span>{task.title}</span>
      <small>{new Date(task.created_at).toLocaleDateString()}</small>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
