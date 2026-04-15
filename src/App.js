import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;

    setTodos([...todos, task]);
    setTask('');
  };

  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo List</h1>

        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Enter a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{
              padding: '10px',
              width: '250px',
              marginRight: '10px',
              borderRadius: '5px',
              border: '1px solid #ccc'
            }}
          />

          <button
            onClick={addTask}
            style={{
              padding: '10px 15px',
              borderRadius: '5px',
              border: 'none',
              backgroundColor: '#61dafb',
              cursor: 'pointer'
            }}
          >
            Add
          </button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {todos.map((todo, index) => (
            <li
              key={index}
              style={{
                margin: '10px 0',
                background: '#282c34',
                padding: '10px',
                borderRadius: '5px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '300px'
              }}
            >
              <span>{todo}</span>

              <button
                onClick={() => deleteTask(index)}
                style={{
                  backgroundColor: 'red',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;