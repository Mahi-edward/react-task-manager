import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setIsError(true);
      return;
    }

    onAdd({ title, createdAt: new Date() });
    setIsError(false);
    setTitle("");
  };

  return (
    <form role="form" onSubmit={handleSubmit}>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <p role="alert">{isError ? "Task title is required" : ""}</p>
      <button type="submit">Add Task</button>
    </form>
  );
}
/**
 * Possible testings
 *
 * 1. Check renders correctly => form, input, button fields is present
 * 2. onChange functionality => fire event and pass value.
 * 3. button click event to add tasks.
 *
 */
