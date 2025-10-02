import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Timetable from './components/Timetable';
import Timer from './components/Timer';
import Notes from './components/Notes';
import Progress from './components/Progress';
import Tasks from './components/Tasks';
import Goals from './components/Goals';
import Login from './components/Login';
import Upload from './components/Upload';
import Chat from './components/Chat';
import Summary from './components/Summary';
import './styles/App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          await axios.get('http://localhost:5000/api/auth/verify', {
            headers: { Authorization: `Bearer ${token}` },
          });
          setIsAuthenticated(true);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    verifyToken();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      {isAuthenticated ? (
        <div className="app">
          <Header setIsAuthenticated={setIsAuthenticated} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/summary" element={<Summary />} />
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/timer" element={<Timer />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/progress" element={<Progress />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/goals" element={<Goals />} />
            </Routes>
          </main>
        </div>
      ) : (
        <Routes>
          <Route path="*" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
