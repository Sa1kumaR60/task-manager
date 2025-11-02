import React, { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditText(tasks[index].text);
  };

  const saveEdit = (index) => {
    const newTasks = [...tasks];
    newTasks[index].text = editText.trim() || newTasks[index].text;
    setTasks(newTasks);
    setEditingIndex(null);
    setEditText("");
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} className={task.completed ? "completed" : ""}>
            {editingIndex === index ? (
              <div className="edit-section">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(index)}>Save</button>
              </div>
            ) : (
              <>
                <div className="task-header">
                  <span
                    onClick={() => toggleComplete(index)}
                    className={task.completed ? "task-text completed-text" : "task-text"}
                  >
                    {task.text}
                  </span>
                  <div className="actions">
                    <button onClick={() => startEdit(index)}>✏️</button>
                    <button onClick={() => deleteTask(index)}>🗑️</button>
                  </div>
                </div>
                {task.completed && (
                  <div className="good-job">🎉 Good Job!</div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
