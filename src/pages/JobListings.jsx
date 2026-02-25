import React from 'react'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'
import './JobListings.css'

const JobListings = () => {
  const { jobs, applications, user } = useApp();

  const appliedIds = applications
    .filter((a) => a.studentName === user?.name)
    .map((a) => a.jobId);

  return (
    <div className="job-listings">
      <h2>Browse Jobs</h2>
      {jobs.length === 0 ? (
        <p>There are no jobs posted yet. Check back later.</p>
      ) : (
        <ul className="job-cards">
          {jobs.map((job) => (
            <li key={job.id} className="job-card">
              <div className="card-header">
                <strong>{job.title}</strong>
                <span className={`status status-${job.status}`}>{job.status}</span>
              </div>
              <p>{job.description}</p>
              <div className="card-footer">
                {appliedIds.includes(job.id) ? (
                  <span className="applied-tag">Applied</span>
                ) : (
                  <Link to={`/apply?jobId=${job.id}`} className="apply-link">
                    Apply
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default JobListings
