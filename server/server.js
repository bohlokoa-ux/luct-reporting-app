const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    return;
  }
  console.log('✅ Connected to MySQL database');
});

// Test API
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!', status: 'success' });
});

// POST: Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const query = 'SELECT id, name, email, role, faculty FROM users WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, results) => {
    if (err) {
      console.error('❌ Login error:', err);
      return res.status(500).json({ error: 'Server error' });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = results[0];
    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        faculty: user.faculty
      }
    });
  });
});

// POST: Save a new report
app.post('/api/reports', (req, res) => {
  const report = req.body;

  const query = `
    INSERT INTO reports (
      faculty_name, class_name, week_of_reporting, date_of_lecture,
      course_name, course_code, lecturer_name, students_present,
      total_registered, venue, scheduled_time, topic_taught,
      learning_outcomes, recommendations
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    report.faculty_name,
    report.class_name,
    report.week_of_reporting,
    report.date_of_lecture,
    report.course_name,
    report.course_code,
    report.lecturer_name,
    report.students_present,
    report.total_registered,
    report.venue,
    report.scheduled_time,
    report.topic_taught,
    report.learning_outcomes,
    report.recommendations
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('❌ Error saving report:', err);
      return res.status(500).json({ error: 'Failed to save report' });
    }
    res.status(201).json({ message: 'Report saved successfully', id: result.insertId });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});