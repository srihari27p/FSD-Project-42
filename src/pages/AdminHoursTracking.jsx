import React from 'react';
import { useApp } from '../context/AppContext';
import './AdminHoursTracking.css';

const AdminHoursTracking = () => {
  const { hours, applications, jobs, updateHours } = useApp();
  const entries = hours.map((h) => {
    const app = applications.find((a) => a.id === h.applicationId);
    const job = jobs.find((j) => j.id === app?.jobId);
    return {
      ...h,
      studentName: app?.studentName,
      jobTitle: job?.title,
    };
  });

  const handleStatus = (id, status) => {
    updateHours(id, { status });
  };

  return (
    <div className="admin-hours">
      <h2>Hours Tracking</h2>
      <ul className="hours-list">
        {entries.map((e) => (
          <li key={e.id} className="hour-card">
            <div>
              <strong>{e.studentName}</strong> - {e.jobTitle}
            </div>
            <div>
              {e.date} &bull; {e.hours} hrs
            </div>
            <div className="status-controls">
              <select
                value={e.status}
                onChange={(e2) => handleStatus(e.id, e2.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminHoursTracking;
