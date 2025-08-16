import { formatDate } from "../utils/formatDate";

export default function TaskList({ tasks, onDelete }) {
  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <ul>
      {tasks.map((task, i) => (
        <li key={i}>
          {task.title} - {formatDate(new Date(task.createdAt))}
          <button onClick={() => onDelete(i)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
