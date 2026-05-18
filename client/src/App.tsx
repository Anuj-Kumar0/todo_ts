import { useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  getTasks,
  toggleTask,
} from "./api/tasks";

import type { Task } from "./types/task";

import "./index.css";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title || !description) return;

    const newTask = await createTask(title, description);

    setTasks((prev) => [newTask, ...prev]);

    setTitle("");
    setDescription("");
  }

  async function handleToggle(id: number) {
    const updatedTask = await toggleTask(id);

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? updatedTask : task
      )
    );
  }

  async function handleDelete(id: number) {
    await deleteTask(id);

    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.completed ? "completed" : ""
              }`}
          >
            <div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>

            <div className="actions">
              <button
                onClick={() => handleToggle(task.id)}
              >
                {task.completed
                  ? "Undo"
                  : "Complete"}
              </button>

              <button
                className="delete"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;