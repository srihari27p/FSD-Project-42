import React from 'react'
import { useApp } from '../context/AppContext'
import './AdminDashboard.css'

const AdminDashboard = () => {
  const { user, jobs, applications, hours } = useApp();

  const totalJobs = jobs.length;
  const openJobs = jobs.filter((j) => j.status === 'open').length;
  const pendingApps = applications.filter((a) => a.status === 'Pending').length;
  const pendingHours = hours.filter((h) => h.status === 'Pending').length;
  const activeStudents = new Set(
    applications.filter((a) => a.status === 'Approved').map((a) => a.studentName)
  ).size;

  // hours this week (last 7 days)
  const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const hoursThisWeek = hours
    .filter((h) => new Date(h.date).getTime() >= oneWeekAgo)
    .reduce((sum, h) => sum + h.hours, 0);

  // payroll estimate for approved hours
  const estPayroll = hours
    .filter((h) => h.status === 'Approved')
    .reduce((sum, h) => {
      const app = applications.find((a) => a.id === h.applicationId);
      const job = jobs.find((j) => j.id === app?.jobId);
      return sum + h.hours * (job?.payRate || 0);
    }, 0);

  const recentApps = applications
    .slice()
    .sort((a,b)=>b.id - a.id)
    .slice(0,5)
    .map((app) => {
      const job = jobs.find((j) => j.id === app.jobId);
      return { ...app, jobTitle: job?.title };
    });

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <div className="cards-row">
        <div className="card">
          <div className="title">Total Job Postings</div>
          <div className="value">{totalJobs}</div>
          <div className="subtitle">{openJobs} currently open</div>
        </div>
        <div className="card">
          <div className="title">Pending Applications</div>
          <div className="value">{pendingApps}</div>
          <div className="subtitle">Require review</div>
        </div>
        <div className="card">
          <div className="title">Pending Hours</div>
          <div className="value">{pendingHours}</div>
          <div className="subtitle">Awaiting approval</div>
        </div>
        <div className="card">
          <div className="title">Active Students</div>
          <div className="value">{activeStudents}</div>
          <div className="subtitle">Currently working</div>
        </div>
        <div className="card">
          <div className="title">Total Hours This Week</div>
          <div className="value">{hoursThisWeek}</div>
          <div className="subtitle">Across all positions</div>
        </div>
        <div className="card">
          <div className="title">Est. Payroll</div>
          <div className="value">${estPayroll.toFixed(2)}</div>
          <div className="subtitle">This week</div>
        </div>
      </div>

      <section className="recent-apps">
        <h3>Recent Applications</h3>
        <ul>
          {recentApps.map((app) => (
            <li key={app.id} className="recent-app-item">
              <div className="app-info">
                <strong>{app.studentName}</strong>
                <span className="job-title">{app.jobTitle}</span>
                <span className="app-date">{new Date(app.id).toLocaleDateString()}</span>
              </div>
              <span className={`status status-${app.status.toLowerCase()}`}>{app.status.toLowerCase()}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function Details({ job, applications, feedbacks, hours }) {
  const { applications: _apps, feedbacks: _feedbacks, hours: _hours } = {
    applications,
    feedbacks,
    hours,
  };
  const { applications: appsState, setApplications } = useAppStateHook();

  const relatedApps = applications.filter((a) => a.jobId === job.id);
  if (relatedApps.length === 0) {
    return <p>No applications yet.</p>;
  }
  return (
    <div>
      <h4>Applications</h4>
      <ul>
        {relatedApps.map((app) => (
          <li key={app.id}>
            {app.studentName} – {app.status}
            <StatusControl app={app} />
            <Subdetails application={app} feedbacks={feedbacks} hours={hours} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatusControl({ app }) {
  const { applications, setApplications, addFeedback } = useAdminHooks();
  const [status, setStatus] = useState(app.status);
  const [message, setMessage] = useState('');

  const updateStatus = () => {
    setApplications((prev) =>
      prev.map((a) => (a.id === app.id ? { ...a, status } : a))
    );
  };

  const sendFeedback = () => {
    if (message.trim()) {
      addFeedback(app.id, message.trim());
      setMessage('');
    }
  };

  return (
    <div style={{ marginTop: '0.5rem' }}>
      <div>
        <label>Status: </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <button onClick={updateStatus}>Update</button>
      </div>
      <div>
        <label>Feedback: </label>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="add feedback"
        />
        <button onClick={sendFeedback}>Send</button>
      </div>
    </div>
  );
}

function Subdetails({ application, feedbacks, hours }) {
  const relatedHours = hours.filter((h) => h.applicationId === application.id);
  const relatedFeedback = feedbacks.filter((f) => f.applicationId === application.id);
  return (
    <div style={{ marginLeft: '1rem' }}>
      {relatedHours.length > 0 && (
        <div>
          <strong>Hours logged:</strong>
          <ul>
            {relatedHours.map((h) => (
              <li key={h.id}>{h.date}: {h.hours}h</li>
            ))}
          </ul>
        </div>
      )}
      {relatedFeedback.length > 0 && (
        <div>
          <strong>Feedback:</strong>
          <ul>
            {relatedFeedback.map((f) => (
              <li key={f.id}>{f.message}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard
