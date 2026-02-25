import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/StudentDashboard'
import JobListings from './pages/JobListings'
import ApplicationForm from './pages/ApplicationForm'
import Layout from './components/Layout'

// student-specific pages
import StudentApplications from './pages/StudentApplications'
import StudentLogHours from './pages/StudentLogHours'
import StudentPerformance from './pages/StudentPerformance'

// admin-specific pages
import AdminJobPostings from './pages/AdminJobPostings'
import AdminApplications from './pages/AdminApplications'
import AdminHoursTracking from './pages/AdminHoursTracking'

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* wrap authenticated routes in layout */}
        <Route element={<Layout />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/applications" element={<StudentApplications />} />
          <Route path="/student/hours" element={<StudentLogHours />} />
          <Route path="/student/performance" element={<StudentPerformance />} />
          <Route path="/jobs" element={<JobListings />} />
          <Route path="/apply" element={<ApplicationForm />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/jobs" element={<AdminJobPostings />} />
          <Route path="/admin/applications" element={<AdminApplications />} />
          <Route path="/admin/hours" element={<AdminHoursTracking />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
