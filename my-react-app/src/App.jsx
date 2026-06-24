import { useState, useEffect } from 'react'
import './App.css'
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }
    setTasks([...tasks, task.trim()]);
    setTask("");
  }
  function deleteTask(index) {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  }
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);
  return (
    <div className="container">
      <h1>Todo App</h1>
      <div className="input-row">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>
      <div className="task-list">
        {tasks.map((item, index) => (
          <div className="task" key={index}>
            <p>{item}</p>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;