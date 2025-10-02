import React, { useState, useEffect } from 'react';
import { Plus, Check, Edit, Trash2 } from 'lucide-react';

const Tasks = () => {
  const user = localStorage.getItem('user');
  const key = user ? `user_${user}_tasks` : null;
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);

  useEffect(() => {
    if (key) {
      const savedTasks = JSON.parse(localStorage.getItem(key) || '[]');
      setTasks(savedTasks);
    }
  }, [key]);

  const addTask = () => {
    if (newTask.trim()) {
      const updatedTasks = [...tasks, { text: newTask.trim(), done: false }];
      setTasks(updatedTasks);
      if (key) localStorage.setItem(key, JSON.stringify(updatedTasks));
      setNewTask('');
    }
  };

  const toggleDone = (index) => {
    const updatedTasks = tasks.map((task, idx) =>
      idx === index ? { ...task, done: !task.done } : task
    );
    setTasks(updatedTasks);
    if (key) localStorage.setItem(key, JSON.stringify(updatedTasks));
  };

  const editTask = (index) => {
    setNewTask(tasks[index].text);
    setEditingIndex(index);
  };

  const updateTask = () => {
    if (newTask.trim() && editingIndex >= 0) {
      const updatedTasks = tasks.map((task, idx) =>
        idx === editingIndex ? { ...task, text: newTask.trim() } : task
      );
      setTasks(updatedTasks);
      if (key) localStorage.setItem(key, JSON.stringify(updatedTasks));
      setNewTask('');
      setEditingIndex(-1);
    }
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, idx) => idx !== index);
    setTasks(updatedTasks);
    if (key) localStorage.setItem(key, JSON.stringify(updatedTasks));
  };

  if (!user) return <p>Please login</p>;

  return (
    <div className="tasks">
      <h2>Daily Tasks</h2>
      <div className="task-input">
        <input
          type="text"
          placeholder="Add a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && (editingIndex >= 0 ? updateTask : addTask)}
        />
        <button onClick={editingIndex >= 0 ? updateTask : addTask}>
          {editingIndex >= 0 ? <Edit size={20} /> : <Plus size={20} />}
        </button>
      </div>
      <div className="tasks-list">
        {tasks.map((task, idx) => (
          <div key={idx} className={`task-item ${task.done ? 'done' : ''}`}>
            <span onClick={() => toggleDone(idx)}>{task.text}</span>
            <div className="task-actions">
              <button onClick={() => editTask(idx)}><Edit size={16} /></button>
              <button onClick={() => deleteTask(idx)}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
