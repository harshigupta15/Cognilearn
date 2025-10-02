import React, { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';

const Timetable = () => {
  const user = localStorage.getItem('user');
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState('');
  const [availableTime, setAvailableTime] = useState(2); // hours per day
  const [schedule, setSchedule] = useState({});

  const addSubject = () => {
    if (newSubject.trim()) {
      setSubjects([...subjects, newSubject.trim()]);
      setNewSubject('');
    }
  };

  const generateSchedule = () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const newSchedule = {};
    let subjectIndex = 0;

    days.forEach(day => {
      const dailySubjects = [];
      let timeLeft = availableTime * 60; // minutes
      while (timeLeft > 0 && subjects.length > 0) {
        const subject = subjects[subjectIndex % subjects.length];
        const studyTime = Math.min(60, timeLeft); // 1 hour max per subject per day
        dailySubjects.push({ subject, time: studyTime });
        timeLeft -= studyTime;
        subjectIndex++;
      }
      newSchedule[day] = dailySubjects;
    });

    setSchedule(newSchedule);
  };

  if (!user) return <p>Please login</p>;

  return (
    <div className="timetable">
      <h2>Study Timetable</h2>
      <div className="input-section">
        <div className="subject-input">
          <input
            type="text"
            placeholder="Add a subject"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSubject()}
          />
          <button onClick={addSubject}><Plus size={20} /></button>
        </div>
        <div className="time-input">
          <label>Available hours per day:</label>
          <input
            type="number"
            min="1"
            max="12"
            value={availableTime}
            onChange={(e) => setAvailableTime(parseInt(e.target.value))}
          />
        </div>
        <button onClick={generateSchedule} className="generate-btn">Generate Schedule</button>
      </div>
      <div className="subjects-list">
        <h3>Your Subjects:</h3>
        <ul>
          {subjects.map((sub, idx) => <li key={idx}>{sub}</li>)}
        </ul>
      </div>
      <div className="schedule-display">
        {Object.keys(schedule).length > 0 && (
          <>
            <h3>Suggested Weekly Schedule:</h3>
            {Object.entries(schedule).map(([day, subs]) => (
              <div key={day} className="day-schedule">
                <h4>{day}</h4>
                {subs.map((s, idx) => (
                  <p key={idx}>{s.subject}: {s.time} minutes</p>
                ))}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Timetable;
