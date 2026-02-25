import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [hours, setHours] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  const login = (email, password, roleOverride) => {
    // simplistic authentication stub: use supplied role or infer from email
    let role = roleOverride || 'student';
    if (!roleOverride && email.toLowerCase().includes('admin')) role = 'admin';
    const name = email.split('@')[0];
    setUser({ role, name, email });
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/student');
    }
  };

  const register = (username, email, password) => {
    // create user and log them in directly
    let role = email.toLowerCase().includes('admin') ? 'admin' : 'student';
    setUser({ role, name: username, email });
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/student');
    }
  };

  const logout = () => {
    setUser(null);
    navigate('/');
  };

  // create a new job posting; accept an object so we can extend with payRate, hoursPerWeek, etc.
  const addJob = (jobData) => {
    const defaultJob = {
      id: Date.now(),
      status: 'open', // open, closed, filled
      posted: new Date().toISOString().split('T')[0],
      department: jobData.department || '',
      hoursPerWeek: jobData.hoursPerWeek || 0,
      payRate: jobData.payRate || 0,
      location: jobData.location || '',
      deadline: jobData.deadline || '',
      ...jobData,
    };
    setJobs((prev) => [...prev, defaultJob]);
    return defaultJob;
  };

  const updateJob = (id, updates) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, ...updates } : j))
    );
  };

  const applyToJob = (jobId, studentName, extras = {}) => {
    // extras may contain email, major, coverLetter, etc.
    const newApp = { id: Date.now(), jobId, studentName, status: 'Pending', ...extras };
    setApplications((prev) => [...prev, newApp]);
    return newApp;
  };

  const updateApplication = (id, updates) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
    );
  };

  const logHours = (applicationId, date, hrs) => {
    const newEntry = { id: Date.now(), applicationId, date, hours: hrs, status: 'Pending' };
    setHours((prev) => [...prev, newEntry]);
    return newEntry;
  };

  const updateHours = (id, updates) => {
    setHours((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
    );
  };

  const removeHours = (id) => {
    setHours((prev) => prev.filter((h) => h.id !== id));
  };

  const addFeedback = (applicationId, message, rating = null) => {
    const newFb = { id: Date.now(), applicationId, message, rating };
    setFeedbacks((prev) => [...prev, newFb]);
    return newFb;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        jobs,
        addJob,
        applications,
        applyToJob,
        hours,
        logHours,
        feedbacks,
        addFeedback,
        updateJob,
        updateApplication,
        updateHours,
        removeHours,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
