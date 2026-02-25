import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import './StudentLogHours.css';

const StudentLogHours = () => {
  const { user, applications, jobs, hours, logHours, updateHours, removeHours } = useApp();
  const [date, setDate] = useState('');
  const [hrs, setHrs] = useState('');
  const [selectedApp, setSelectedApp] = useState('');

  const myApps = useMemo(
    () => applications.filter((a) => a.studentName === user?.name),
    [applications, user?.name]
  );

  useEffect(() => {
    if (!selectedApp && myApps.length > 0) {
      setSelectedApp(String(myApps[0].id));
    }
  }, [myApps, selectedApp]);

  const myHours = useMemo(() => {
    return hours
      .filter((h) => {
        const app = applications.find((a) => a.id === h.applicationId);
        return app?.studentName === user?.name;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [hours, applications, user?.name]);

  const totals = useMemo(() => {
    const logged = myHours.reduce((sum, item) => sum + Number(item.hours || 0), 0);
    const approved = myHours
      .filter((item) => item.status === 'Approved')
      .reduce((sum, item) => sum + Number(item.hours || 0), 0);
    const pending = myHours
      .filter((item) => item.status === 'Pending')
      .reduce((sum, item) => sum + Number(item.hours || 0), 0);
    return { logged, approved, pending };
  }, [myHours]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedHours = Number(hrs);
    if (!date || !selectedApp || !Number.isFinite(parsedHours) || parsedHours <= 0) return;
    logHours(Number(selectedApp), date, parsedHours);
    setDate('');
    setHrs('');
  };

  const handleEdit = (id) => {
    const entry = hours.find((h) => h.id === id);
    if (!entry) return;
    const newDate = window.prompt('New date (YYYY-MM-DD)', entry.date);
    const newHours = window.prompt('New hours', String(entry.hours));
    const parsedHours = Number(newHours);
    if (newDate && Number.isFinite(parsedHours) && parsedHours > 0) {
      updateHours(id, { date: newDate, hours: parsedHours });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this entry?')) {
      removeHours(id);
    }
  };

  return (
    <section className="log-hours">
      <div className="hours-head">
        <h2>Hours Tracking</h2>
        <p>Track your worked hours and view all submitted entries.</p>
      </div>

      <div className="hours-summary">
        <article className="summary-card">
          <span>Total Logged</span>
          <strong>{totals.logged}h</strong>
        </article>
        <article className="summary-card">
          <span>Approved</span>
          <strong>{totals.approved}h</strong>
        </article>
        <article className="summary-card">
          <span>Pending</span>
          <strong>{totals.pending}h</strong>
        </article>
      </div>

      {myApps.length === 0 ? (
        <p className="empty-text">You have no application yet to log hours for.</p>
      ) : (
        <form className="log-form" onSubmit={handleSubmit}>
          <select value={selectedApp} onChange={(e) => setSelectedApp(e.target.value)} required>
            {myApps.map((app) => {
              const job = jobs.find((j) => j.id === app.jobId);
              return (
                <option key={app.id} value={String(app.id)}>
                  {job?.title || 'Job'} ({app.status})
                </option>
              );
            })}
          </select>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          <input
            type="number"
            min="0.5"
            step="0.5"
            placeholder="Hours"
            value={hrs}
            onChange={(e) => setHrs(e.target.value)}
            required
          />
          <button type="submit">Add Hours</button>
        </form>
      )}

      {myHours.length === 0 ? (
        <p className="empty-text">No hours submitted yet.</p>
      ) : (
        <div className="hours-table-wrap">
          <table className="hours-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Job</th>
                <th>Hours</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myHours.map((entry) => {
                const app = applications.find((a) => a.id === entry.applicationId);
                const job = jobs.find((j) => j.id === app?.jobId);
                return (
                  <tr key={entry.id}>
                    <td>{entry.date}</td>
                    <td>{job?.title || 'Unknown job'}</td>
                    <td>{entry.hours}h</td>
                    <td>
                      <span className={`status-badge ${String(entry.status || 'Pending').toLowerCase()}`}>
                        {entry.status || 'Pending'}
                      </span>
                    </td>
                    <td className="actions">
                      <button type="button" onClick={() => handleEdit(entry.id)}>
                        Edit
                      </button>
                      <button type="button" className="danger" onClick={() => handleDelete(entry.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default StudentLogHours;
