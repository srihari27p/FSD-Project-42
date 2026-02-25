import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './AdminApplications.css';

const AdminApplications = () => {
  const { applications, jobs, updateApplication, feedbacks, addFeedback } = useApp();
  const [selectedApp, setSelectedApp] = useState(null);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);

  const handleStatusChange = (app, status) => {
    updateApplication(app.id, { status });
  };

  const sendFeedback = () => {
    if (selectedApp && message.trim()) {
      addFeedback(selectedApp.id, message.trim(), rating);
      setMessage('');
      setRating(5);
      setSelectedApp(null);
    }
  };

  const appsWithJobs = applications.map((app) => {
    const job = jobs.find((j) => j.id === app.jobId);
    return { ...app, jobTitle: job?.title }; 
  });

  return (
    <div className="admin-apps">
      <h2>Applications</h2>
      <ul className="app-list">
        {appsWithJobs.map((app) => (
          <li key={app.id} className="app-card">
            <div className="info">
              <strong>{app.studentName}</strong> applied for{' '}
              <em>{app.jobTitle}</em>
            </div>
            <div className="controls">
              <select
                value={app.status}
                onChange={(e) => handleStatusChange(app, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
              <button onClick={() => setSelectedApp(app)}>
                Add feedback / rating
              </button>
            </div>
          </li>
        ))}
      </ul>

      {selectedApp && (
        <div className="feedback-box">
          <h3>Feedback for {selectedApp.studentName}</h3>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a note..."
          />
          <div className="rating-input">
            <label>Rating:</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              {[5,4,3,2,1].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <button onClick={sendFeedback}>Submit</button>
          <button onClick={() => setSelectedApp(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default AdminApplications;
