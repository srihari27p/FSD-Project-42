import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const continueHandler = () => {
    navigate('/login', { state: { role } });
  };

  return (
    <div className="home-page">
      <div className="home-left">
        <div className="home-title">Welcome to Work Study Program</div>
      </div>
      <div className="home-right">
        <div className="home-card">
          <h1>Work-Study Portal</h1>
          <p>Select your role to continue</p>
          <div className="role-options">
            <div
              className={`role-box ${role === 'student' ? 'selected' : ''}`}
              onClick={() => setRole('student')}
            >
              <span className="icon student">🎓</span>
              <span className="label">Student</span>
            </div>
            <div
              className={`role-box ${role === 'admin' ? 'selected' : ''}`}
              onClick={() => setRole('admin')}
            >
              <span className="icon admin">📁</span>
              <span className="label">Admin</span>
            </div>
          </div>
          <button className="continue-btn" onClick={continueHandler}>
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
