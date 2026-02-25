import React from 'react';
import { useApp } from '../context/AppContext';
import './StudentDashboard.css';

const CardIcon = ({ name }) => {
  const icons = {
    applications: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5h8v2" />
      </svg>
    ),
    hours: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6l4 2" />
      </svg>
    ),
    earnings: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v18" />
        <path d="M16 7.5c0-1.9-1.8-3.5-4-3.5s-4 1.4-4 3.2c0 4.6 8 2.2 8 6.8 0 1.8-1.8 3.2-4 3.2s-4-1.6-4-3.5" />
      </svg>
    ),
    rating: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.3-5.5-2.9-5.5 2.9 1-6.3L3 9.6l6.2-.9L12 3Z" />
      </svg>
    ),
  };

  return <span className="metric-icon">{icons[name]}</span>;
};

const StudentDashboard = () => {
  const { user, applications, jobs, hours, feedbacks } = useApp();

  const myApps = applications.filter((a) => a.studentName === user?.name);
  const approvedApps = myApps.filter((a) => a.status === 'Approved');

  const approvedHours = hours.filter((h) => {
    const app = applications.find((a) => a.id === h.applicationId);
    return app?.studentName === user?.name && app.status === 'Approved';
  });

  const totalHours = approvedHours.reduce((sum, h) => sum + h.hours, 0);

  const totalEarnings = approvedHours.reduce((sum, h) => {
    const app = applications.find((a) => a.id === h.applicationId);
    const job = jobs.find((j) => j.id === app?.jobId);
    return sum + h.hours * (job?.payRate || 0);
  }, 0);

  const myFeedback = feedbacks.filter((f) => {
    const app = applications.find((a) => a.id === f.applicationId);
    return app?.studentName === user?.name;
  });

  const latestFeedback = myFeedback[myFeedback.length - 1];
  const ratingValue = latestFeedback?.rating ? `${latestFeedback.rating}.0/5.0` : 'N/A';
  const reviewCount = myFeedback.length;

  return (
    <section className="student-dashboard">
      <header className="dashboard-hero">
        <h2>Welcome, {user?.name || 'Student'}!</h2>
        <p>Your work-study dashboard</p>
      </header>

      <div className="metrics-grid">
        <article className="metric-card">
          <div className="metric-head">
            <h3>Active Applications</h3>
            <CardIcon name="applications" />
          </div>
          <p className="metric-value">{myApps.length}</p>
          <p className="metric-note">{approvedApps.length} accepted position(s)</p>
        </article>

        <article className="metric-card">
          <div className="metric-head">
            <h3>Hours This Week</h3>
            <CardIcon name="hours" />
          </div>
          <p className="metric-value">{totalHours}</p>
          <p className="metric-note">{totalHours} total hours logged</p>
        </article>

        <article className="metric-card">
          <div className="metric-head">
            <h3>Total Earnings</h3>
            <CardIcon name="earnings" />
          </div>
          <p className="metric-value">${totalEarnings.toFixed(2)}</p>
          <p className="metric-note">From approved hours</p>
        </article>

        <article className="metric-card">
          <div className="metric-head">
            <h3>Performance Rating</h3>
            <CardIcon name="rating" />
          </div>
          <p className="metric-value">{ratingValue}</p>
          <p className="metric-note">Based on {reviewCount} review(s)</p>
        </article>
      </div>
    </section>
  );
};

export default StudentDashboard;
