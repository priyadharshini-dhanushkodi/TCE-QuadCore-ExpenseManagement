const express = require('express');
const mysql = require('mysql2/promise');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" })); // allow React frontend

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'expense_man',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Middleware: DB connection
app.use(async (req, res, next) => {
    try {
        req.db = await pool.getConnection();
        next();
    } catch (err) {
        console.error('Database connection error:', err.message);
        res.status(500).json({ error: 'Database connection failed' });
    }
});

// LOGIN
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const db = req.db;
  try {
    const [rows] = await db.execute(
      `SELECT id, role FROM users WHERE email = ? AND password = ?`,
      [email, password]
    );

    if (rows.length === 0) return res.status(401).json({ error: "Invalid credentials" });

    res.json({ message: "Login successful", role: rows[0].role, userId: rows[0].id });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  } finally {
    db.release();
  }
});

// SIGNUP (your existing one here ...)

// Other routes: create-employee, create-manager, expenses, approvals...
// (Paste all your backend code here, exactly as you wrote)

app.listen(5000, () => console.log("Server running on http://localhost:5000"));