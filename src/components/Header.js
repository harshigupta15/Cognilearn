import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Sun, Moon, LogOut } from 'lucide-react';

const Header = ({ setIsAuthenticated }) => {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="logo">
        <h1>CogniLearn</h1>
      </div>
      <nav className="nav">
        <Link to="/">Dashboard</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/chat">Chat</Link>
        <Link to="/summary">Summary</Link>
        <Link to="/timetable">Timetable</Link>
        <Link to="/timer">Timer</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/progress">Progress</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/goals">Goals</Link>
      </nav>
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>
      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={24} />
      </button>
    </header>
  );
};

export default Header;
