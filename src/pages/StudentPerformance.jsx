import React from 'react';
import { useApp } from '../context/AppContext';
import './StudentPerformance.css';

const StudentPerformance = () => {
  const { user, applications, feedbacks } = useApp();
  const myApps = applications.filter((a) => a.studentName === user?.name);
  const myFeedback = feedbacks.filter((f) => {
    const app = applications.find((a) => a.id === f.applicationId);
    return app?.studentName === user?.name;
  });

  const avgRating =
    myFeedback.length > 0
      ? (
          myFeedback.reduce((sum, f) => sum + (f.rating || 0), 0) /
          myFeedback.length
        ).toFixed(1)
      : null;

  return (
    <div className="performance-page">
      <h2>Performance</h2>
      {avgRating ? (
        <div className="summary-card">
          <div className="rating">
            <span className="star">⭐</span> {avgRating} / 5.0
          </div>
          <div className="based-on">Based on {myFeedback.length} review(s)</div>
        </div>
      ) : (
        <p>No performance reviews yet.</p>
      )}
      {myFeedback.length > 0 && (
        <div className="reviews">
          {myFeedback.map((f) => {
            const app = applications.find((a) => a.id === f.applicationId);
            const jobTitle = app
              ? applications.find((a) => a.id === f.applicationId)?.jobId
              : '';
            return (
              <div key={f.id} className="review-card">
                <div className="rev-header">
                  <span>Rating: {f.rating || 'N/A'}</span>
                </div>
                <div className="rev-message">{f.message}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentPerformance;
