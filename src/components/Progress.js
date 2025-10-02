import React, { useEffect, useState } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const Progress = () => {
  const user = localStorage.getItem('user');
  const [studyData, setStudyData] = useState([]);
  const [goalsData, setGoalsData] = useState([]);

  useEffect(() => {
    if (user) {
      // Mock data for study hours (in minutes) over last 7 days
      const studyHours = JSON.parse(localStorage.getItem(`user_${user}_studyHours`) || '[60, 90, 45, 120, 80, 100, 70]');
      setStudyData(studyHours);

      // Goals: achieved vs pending
      const goals = JSON.parse(localStorage.getItem(`user_${user}_goals`) || '[]');
      const achieved = goals.filter(g => g.achieved).length;
      const pending = goals.length - achieved;
      setGoalsData([achieved, pending]);
    }
  }, [user]);

  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Study Time (minutes)',
      data: studyData,
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
    }],
  };

  const pieData = {
    labels: ['Achieved', 'Pending'],
    datasets: [{
      data: goalsData,
      backgroundColor: ['#4CAF50', '#FFC107'],
    }],
  };

  if (!user) return <p>Please login</p>;

  return (
    <div className="progress">
      <h2>Your Progress</h2>
      <div className="charts">
        <div className="chart">
          <h3>Weekly Study Time</h3>
          <Bar data={barData} />
        </div>
        <div className="chart">
          <h3>Goals Status</h3>
          <Pie data={pieData} />
        </div>
      </div>
      <p>Keep up the great work! Track your growth and stay motivated.</p>
    </div>
  );
};

export default Progress;
