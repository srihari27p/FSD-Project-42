import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './ApplicationForm.css'

const ApplicationForm = () => {
  const { jobs, user, applyToJob } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const jobId = Number(searchParams.get('jobId'));
  const job = jobs.find((j) => j.id === jobId);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [major, setMajor] = useState('');
  const [cover, setCover] = useState('');

  useEffect(() => {
    if (!job) {
      // redirect back if job not found
      navigate('/jobs');
    }
  }, [job, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (job && name.trim()) {
      applyToJob(job.id, name.trim(), { email, major, coverLetter: cover });
      navigate('/student');
    }
  };

  if (!job) return null;

  return (
    <div>
      <h2>Apply for {job.title}</h2>
      <p>{job.description}</p>
      <form onSubmit={handleSubmit} className="app-form">
        <div>
          <label>Your name:</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Major/Department:</label>
          <input
            value={major}
            onChange={(e) => setMajor(e.target.value)}
          />
        </div>
        <div>
          <label>Cover Letter:</label>
          <textarea
            value={cover}
            onChange={(e) => setCover(e.target.value)}
            rows={4}
          />
        </div>
        <button type="submit">Submit application</button>
      </form>
    </div>
  )
}

export default ApplicationForm
