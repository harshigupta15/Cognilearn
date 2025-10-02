import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const Timer = () => {
  const user = localStorage.getItem('user');
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isStudy, setIsStudy] = useState(true);
  const [startTime, setStartTime] = useState(null);
  const intervalRef = useRef(null);
  const audioRef = useRef(new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.wav')); // Simple bell sound

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      audioRef.current.play();
      if (isStudy && user) {
        // Only update study time after completing a study session
        const totalStudyTime = localStorage.getItem(`user_${user}_studyTime`) || 0;
        localStorage.setItem(`user_${user}_studyTime`, (parseInt(totalStudyTime) + 25 * 60).toString());
        // Update weekly study hours
        const studyHours = JSON.parse(localStorage.getItem(`user_${user}_studyHours`) || '[0,0,0,0,0,0,0]');
        const today = new Date().getDay();
        studyHours[today] += 25;
        localStorage.setItem(`user_${user}_studyHours`, JSON.stringify(studyHours));
        setIsStudy(false);
        setTimeLeft(5 * 60); // 5 min break
      } else {
        setIsStudy(true);
        setTimeLeft(25 * 60); // back to study
      }
      setIsRunning(false);
      setStartTime(null);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, isStudy]);

  const startPause = () => {
    setIsRunning(!isRunning);
    if (!isRunning && !startTime) {
      setStartTime(Date.now());
    }
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(isStudy ? 25 * 60 : 5 * 60);
    setStartTime(null);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer">
      <h2>{isStudy ? 'Study Time' : 'Break Time'}</h2>
      <div className="timer-display">
        <div className="circle">
          <span className="time">{formatTime(timeLeft)}</span>
        </div>
      </div>
      <div className="controls">
        <button onClick={startPause}>
          {isRunning ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button onClick={reset}>
          <RotateCcw size={24} />
        </button>
      </div>
      <p>Focus on your studies! Take breaks to recharge.</p>
    </div>
  );
};

export default Timer;
