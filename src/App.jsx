import { useEffect, useState } from "react";
import axios from "axios";
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // Fetch all tasks
  useEffect(() => {
    axios.get("https://quicklist-backend.onrender.com/tasks").then(res => setTasks(res.data));
  }, []);

  // Add new task
  const addTask = async () => {
    if (!title) return;
    const res = await axios.post("https://quicklist-backend.onrender.com/tasks", { title });
    setTasks([...tasks, res.data]);
    setTitle("");
  };

  // Update existing task
  const updateTask = async (id, oldTitle) => {
    const newTitle = prompt("Enter new title:", oldTitle);
    if (newTitle && newTitle !== oldTitle) {
      const res = await axios.put(`https://quicklist-backend.onrender.com/tasks/${id}`, { title: newTitle });
      setTasks(tasks.map(t => (t._id === id ? res.data : t)));
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    await axios.delete(`https://quicklist-backend.onrender.com/tasks/${id}`);
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
  <div className="app-container">
    <div className="app-card">
      <h1 className="text-center mb-4 fw-bold">QuickList Smart</h1>

      {/* Add Task */}
      <div className="d-flex mb-4">
        <input
          className="form-control me-2"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Add a new task..."
        />
        <button className="btn btn-primary" onClick={addTask}>Add</button>
      </div>

      {/* Task List */}
      <ul className="list-group">
        {tasks.map(task => (
          <li
            key={task._id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="task-title">
              {task.title}{" "}
              <span className="badge bg-secondary">{task.priority}</span>
            </div>
            <div className="task-actions d-flex">
              <button
                className="btn btn-sm btn-warning me-2"
                onClick={() => updateTask(task._id, task.title)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
};

export default App;
