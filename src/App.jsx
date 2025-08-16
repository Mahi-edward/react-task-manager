import { useEffect } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { fetchTasks, createTask } from "./api/tasks";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  useEffect(() => {
    fetchTasks()
      .then((data) => setTasks(data))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addTask = async (task) => {
    const savedTask = await createTask(task);
    setTasks([...tasks, savedTask]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <Header />
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}
