import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, BookOpen, CheckCircle, Target } from 'lucide-react';

const Dashboard = () => {
  const user = localStorage.getItem('user');
  const [stats, setStats] = useState({
    studyTime: 0,
    tasksCompleted: 0,
    notesCount: 0,
    goalsAchieved: 0
  });

  useEffect(() => {
    if (user) {
      // Load stats from localStorage with user-specific keys
      const studyTime = localStorage.getItem(`user_${user}_studyTime`) || 0;
      const tasks = JSON.parse(localStorage.getItem(`user_${user}_tasks`) || '[]');
      const notes = JSON.parse(localStorage.getItem(`user_${user}_notes`) || '[]');
      const goals = JSON.parse(localStorage.getItem(`user_${user}_goals`) || '[]');

      setStats({
        studyTime: parseInt(studyTime),
        tasksCompleted: tasks.filter(t => t.done).length,
        notesCount: notes.length,
        goalsAchieved: goals.filter(g => g.achieved).length
      });
    }
  }, [user]);

  if (!user) return <p>Please login</p>;

  return (
    <div className="dashboard">
      <h2>Welcome to Your Study Assistant</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <Clock size={32} />
          <h3>{Math.floor(stats.studyTime / 60)}h {stats.studyTime % 60}m</h3>
          <p>Study Time Today</p>
        </div>
        <div className="stat-card">
          <CheckCircle size={32} />
          <h3>{stats.tasksCompleted}</h3>
          <p>Tasks Completed</p>
        </div>
        <div className="stat-card">
          <BookOpen size={32} />
          <h3>{stats.notesCount}</h3>
          <p>Notes Saved</p>
        </div>
        <div className="stat-card">
          <Target size={32} />
          <h3>{stats.goalsAchieved}</h3>
          <p>Goals Achieved</p>
        </div>
      </div>
      <div className="quick-links">
        <Link to="/upload" className="link-card">Upload Study Material</Link>
        <Link to="/chat" className="link-card">Chat with Documents</Link>
        <Link to="/timetable" className="link-card">Plan Your Timetable</Link>
        <Link to="/timer" className="link-card">Start Studying</Link>
        <Link to="/tasks" className="link-card">Manage Tasks</Link>
      </div>
    </div>
  );
};

export default Dashboard;
