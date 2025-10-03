import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportData, setReportData] = useState({
    faculty_name: '',
    class_name: '',
    week_of_reporting: '',
    date_of_lecture: '',
    course_name: '',
    course_code: '',
    lecturer_name: '',
    students_present: '',
    total_registered: '',
    venue: '',
    scheduled_time: '',
    topic_taught: '',
    learning_outcomes: '',
    recommendations: ''
  });
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        email: formData.email,
        password: formData.password
      });
      setUser(response.data.user);
    } catch (err) {
      setError('❌ Invalid email or password');
    }
  };

  const handleReportChange = (e) => {
    setReportData({
      ...reportData,
      [e.target.name]: e.target.value
    });
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    setSubmitMessage('');
    try {
      await axios.post('http://localhost:5000/api/reports', reportData);
      setSubmitMessage('✅ Report submitted successfully!');
      setReportData({
        faculty_name: '',
        class_name: '',
        week_of_reporting: '',
        date_of_lecture: '',
        course_name: '',
        course_code: '',
        lecturer_name: '',
        students_present: '',
        total_registered: '',
        venue: '',
        scheduled_time: '',
        topic_taught: '',
        learning_outcomes: '',
        recommendations: ''
      });
    } catch (err) {
      setSubmitMessage('❌ Failed to submit report. Please try again.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setShowReportForm(false);
    setSubmitMessage('');
  };

  // Student Dashboard
  const renderStudentDashboard = () => (
    <div className="container mt-4">
      <h2>Student Dashboard</h2>
      <p>Welcome, {user.name}!</p>
      <div className="card mb-3">
        <div className="card-body">
          <h5>📚 Monitoring</h5>
          <p>View your class reports and attendance records.</p>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h5>⭐ Rating</h5>
          <p>Rate your lectures and provide feedback.</p>
        </div>
      </div>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>Logout</button>
    </div>
  );

  // Lecturer Dashboard
  const renderLecturerDashboard = () => (
    <div className="container mt-4">
      <h2>Lecturer Dashboard</h2>
      <p>Welcome, {user.name}!</p>
      <button className="btn btn-primary me-2" onClick={() => setShowReportForm(true)}>
        📝 Submit Report
      </button>
      <button className="btn btn-secondary me-2">📚 My Classes</button>
      <button className="btn btn-info me-2">👁️ Monitoring</button>
      <button className="btn btn-warning">⭐ Rating</button>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>Logout</button>
    </div>
  );

  // PRL Dashboard
  const renderPRLDashboard = () => (
    <div className="container mt-4">
      <h2>Principal Lecturer (PRL) Dashboard</h2>
      <p>Welcome, {user.name}!</p>
      <button className="btn btn-success me-2">📚 Courses</button>
      <button className="btn btn-primary me-2">📄 Reports</button>
      <button className="btn btn-info me-2">👁️ Monitoring</button>
      <button className="btn btn-warning me-2">⭐ Rating</button>
      <button className="btn btn-secondary">🏫 Classes</button>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>Logout</button>
    </div>
  );

  // PL Dashboard
  const renderPLDashboard = () => (
    <div className="container mt-4">
      <h2>Program Leader (PL) Dashboard</h2>
      <p>Welcome, {user.name}!</p>
      <button className="btn btn-success me-2">📚 Courses</button>
      <button className="btn btn-primary me-2">📄 Reports</button>
      <button className="btn btn-info me-2">👁️ Monitoring</button>
      <button className="btn btn-secondary me-2">🏫 Classes</button>
      <button className="btn btn-dark me-2">👨‍🏫 Lectures</button>
      <button className="btn btn-warning">⭐ Rating</button>
      <button className="btn btn-danger mt-3" onClick={handleLogout}>Logout</button>
    </div>
  );

  if (!user) {
    return (
      <div className="container mt-4">
        <h2>LUCT Reporting System - Login</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
      </div>
    );
  }

  if (showReportForm) {
    return (
      <div className="container mt-4">
        <h2>Lecturer Reporting Form</h2>
        <button className="btn btn-secondary mb-3" onClick={() => setShowReportForm(false)}>
          ← Back to Dashboard
        </button>

        {submitMessage && (
          <div className={`alert ${submitMessage.startsWith('✅') ? 'alert-success' : 'alert-danger'}`}>
            {submitMessage}
          </div>
        )}

        <form onSubmit={handleReportSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Faculty Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="faculty_name"
                  value={reportData.faculty_name}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Class Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="class_name"
                  value={reportData.class_name}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label">Week of Reporting</label>
                <input
                  type="number"
                  className="form-control"
                  name="week_of_reporting"
                  value={reportData.week_of_reporting}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label">Date of Lecture</label>
                <input
                  type="date"
                  className="form-control"
                  name="date_of_lecture"
                  value={reportData.date_of_lecture}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label">Scheduled Lecture Time</label>
                <input
                  type="time"
                  className="form-control"
                  name="scheduled_time"
                  value={reportData.scheduled_time}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Course Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="course_name"
                  value={reportData.course_name}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Course Code</label>
                <input
                  type="text"
                  className="form-control"
                  name="course_code"
                  value={reportData.course_code}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Lecturer’s Name</label>
            <input
              type="text"
              className="form-control"
              name="lecturer_name"
              value={reportData.lecturer_name}
              onChange={handleReportChange}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Actual Number of Students Present</label>
                <input
                  type="number"
                  className="form-control"
                  name="students_present"
                  value={reportData.students_present}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Total Registered Students</label>
                <input
                  type="number"
                  className="form-control"
                  name="total_registered"
                  value={reportData.total_registered}
                  onChange={handleReportChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Venue of the Class</label>
            <input
              type="text"
              className="form-control"
              name="venue"
              value={reportData.venue}
              onChange={handleReportChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Topic Taught</label>
            <textarea
              className="form-control"
              name="topic_taught"
              value={reportData.topic_taught}
              onChange={handleReportChange}
              rows="3"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Learning Outcomes</label>
            <textarea
              className="form-control"
              name="learning_outcomes"
              value={reportData.learning_outcomes}
              onChange={handleReportChange}
              rows="3"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Lecturer’s Recommendations</label>
            <textarea
              className="form-control"
              name="recommendations"
              value={reportData.recommendations}
              onChange={handleReportChange}
              rows="3"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">Submit Report</button>
        </form>

        <button className="btn btn-danger mt-3" onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // Render dashboard based on role
  switch (user.role) {
    case 'student':
      return renderStudentDashboard();
    case 'lecturer':
      return renderLecturerDashboard();
    case 'prl':
      return renderPRLDashboard();
    case 'pl':
      return renderPLDashboard();
    default:
      return <div className="container mt-4">Unknown role. <button className="btn btn-danger" onClick={handleLogout}>Logout</button></div>;
  }
}

export default App;