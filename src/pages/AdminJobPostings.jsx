import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './AdminJobPostings.css';

const AdminJobPostings = () => {
  const { jobs, addJob, updateJob } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    description: '',
    hoursPerWeek: '',
    payRate: '',
    location: '',
    deadline: '',
    status: 'Open',
  });

  const openForm = () => setShowForm(true);
  const closeForm = () => setShowForm(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob({
      title: formData.title,
      department: formData.department,
      description: formData.description,
      hoursPerWeek: Number(formData.hoursPerWeek),
      payRate: Number(formData.payRate),
      location: formData.location,
      deadline: formData.deadline,
      status: formData.status.toLowerCase(),
    });
    setFormData({
      title: '',
      department: '',
      description: '',
      hoursPerWeek: '',
      payRate: '',
      location: '',
      deadline: '',
      status: 'Open',
    });
    closeForm();
  };

  return (
    <div className="admin-jobs">
      <h2>Job Postings</h2>
      <button className="new-btn" onClick={openForm}>
        + New Job Posting
      </button>
      <div className="posting-list">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>Create New Job Posting</h3>
            <form onSubmit={handleSubmit} className="job-form">
              <input
                name="title"
                placeholder="Job Title"
                value={formData.title}
                onChange={handleChange}
                required
              />
              <input
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
              />
              <input
                name="hoursPerWeek"
                type="number"
                placeholder="Hours per Week"
                value={formData.hoursPerWeek}
                onChange={handleChange}
              />
              <input
                name="payRate"
                type="number"
                placeholder="Pay Rate ($/hour)"
                value={formData.payRate}
                onChange={handleChange}
              />
              <input
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />
              <input
                name="deadline"
                type="date"
                value={formData.deadline}
                onChange={handleChange}
              />
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Open</option>
                <option>Closed</option>
                <option>Filled</option>
              </select>
              <div className="form-actions">
                <button type="submit" className="create-btn">
                  Create Job Posting
                </button>
                <button type="button" onClick={closeForm} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h4>{job.title}</h4>
      <small>{job.department}</small>
      <p>{job.description}</p>
      <div className="meta">
        {job.hoursPerWeek ? <span>{job.hoursPerWeek} hrs/week</span> : null}
        {job.payRate ? <span>${job.payRate}/hour</span> : null}
        {job.location ? <span>{job.location}</span> : null}
      </div>
      <div className="job-footer">
        <span>Posted: {job.posted}</span>
        {job.deadline && <span>Deadline: {job.deadline}</span>}
        <span className={`status status-${job.status}`}>{job.status}</span>
      </div>
    </div>
  );
}

export default AdminJobPostings;
