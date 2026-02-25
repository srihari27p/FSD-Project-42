import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './StudentApplications.css';

const StudentApplications = () => {
  const { user, applications, jobs } = useApp();
  const myApps = applications.filter((a) => a.studentName === user?.name);
  const [filter, setFilter] = useState('All');

  const filtered = myApps.filter((a) => {
    if (filter === 'All') return true;
    return a.status === filter;
  });

  return (
    <div className="student-apps">
      <h2>My Applications</h2>
      <div className="tabs">
        {['All', 'Pending', 'Approved', 'Rejected'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f} {f !== 'All' && `(${myApps.filter((a) => a.status === f).length})`}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p>No applications to display.</p>
      ) : (
        <ul className="app-list">
          {filtered.map((app) => {
            const job = jobs.find((j) => j.id === app.jobId);
            return (
              <li key={app.id} className="app-card">
                <div className="app-header">
                  <span className="job-title">{job?.title}</span>
                  <span className={`status status-${app.status.toLowerCase()}`}>
                    {app.status.toLowerCase()}
                  </span>
                </div>
                <div className="app-details">
                  <small>{job?.department}</small>
                  <p>Applied: {new Date(app.id).toLocaleDateString()}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default StudentApplications;
