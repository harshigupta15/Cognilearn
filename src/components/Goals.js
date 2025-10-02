import React, { useState, useEffect } from 'react';
import { Plus, Check, Edit, Trash2 } from 'lucide-react';

const Goals = () => {
  const user = localStorage.getItem('user');
  const key = user ? `user_${user}_goals` : null;
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);

  useEffect(() => {
    if (key) {
      const savedGoals = JSON.parse(localStorage.getItem(key) || '[]');
      setGoals(savedGoals);
    }
  }, [key]);

  const addGoal = () => {
    if (newGoal.trim()) {
      const updatedGoals = [...goals, { text: newGoal.trim(), achieved: false }];
      setGoals(updatedGoals);
      if (key) localStorage.setItem(key, JSON.stringify(updatedGoals));
      setNewGoal('');
    }
  };

  const toggleAchieved = (index) => {
    const updatedGoals = goals.map((goal, idx) =>
      idx === index ? { ...goal, achieved: !goal.achieved } : goal
    );
    setGoals(updatedGoals);
    if (key) localStorage.setItem(key, JSON.stringify(updatedGoals));
  };

  const editGoal = (index) => {
    setNewGoal(goals[index].text);
    setEditingIndex(index);
  };

  const updateGoal = () => {
    if (newGoal.trim() && editingIndex >= 0) {
      const updatedGoals = goals.map((goal, idx) =>
        idx === editingIndex ? { ...goal, text: newGoal.trim() } : goal
      );
      setGoals(updatedGoals);
      if (key) localStorage.setItem(key, JSON.stringify(updatedGoals));
      setNewGoal('');
      setEditingIndex(-1);
    }
  };

  const deleteGoal = (index) => {
    const updatedGoals = goals.filter((_, idx) => idx !== index);
    setGoals(updatedGoals);
    if (key) localStorage.setItem(key, JSON.stringify(updatedGoals));
  };

  if (!user) return <p>Please login</p>;

  return (
    <div className="goals">
      <h2>Long-Term Goals</h2>
      <div className="goal-input">
        <input
          type="text"
          placeholder="Add a new goal"
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && (editingIndex >= 0 ? updateGoal : addGoal)}
        />
        <button onClick={editingIndex >= 0 ? updateGoal : addGoal}>
          {editingIndex >= 0 ? <Edit size={20} /> : <Plus size={20} />}
        </button>
      </div>
      <div className="goals-list">
        {goals.map((goal, idx) => (
          <div key={idx} className={`goal-item ${goal.achieved ? 'achieved' : ''}`}>
            <span onClick={() => toggleAchieved(idx)}>{goal.text}</span>
            <div className="goal-actions">
              <button onClick={() => editGoal(idx)}><Edit size={16} /></button>
              <button onClick={() => deleteGoal(idx)}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Goals;
