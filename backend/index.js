const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'vulnhat-secret-key';

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// Database connection
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'alpha',
  database: process.env.DB_DATABASE || 'vulnhat'
};

// Auth middleware
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM users WHERE id = ?', [decoded.sub]);
    await connection.end();

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = rows[0];
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

// Routes
app.post('/auth/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);
    await connection.end();

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];

    // Check if user has admin role
    if (!['admin', 'superadmin'].includes(user.role)) {
      return res.status(401).json({ message: 'Access denied. Admin role required.' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { 
        email: user.email, 
        sub: user.id, 
        role: user.role,
        username: user.username 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.get('/auth/admin/verify', authenticateToken, (req, res) => {
  res.json({
    valid: true,
    user: {
      id: req.user.id,
      email: req.user.email,
      username: req.user.username,
      role: req.user.role,
    }
  });
});

// Statistics endpoints for dashboard
app.get('/users/count', authenticateToken, async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM users');
    await connection.end();
    res.json({ count: rows[0].count });
  } catch (error) {
    res.json({ count: 0 });
  }
});

app.get('/ctf/count', authenticateToken, async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM ctf_events');
    await connection.end();
    res.json({ count: rows[0].count });
  } catch (error) {
    res.json({ count: 0 });
  }
});

app.get('/workshops/count', authenticateToken, async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM workshops');
    await connection.end();
    res.json({ count: rows[0].count });
  } catch (error) {
    res.json({ count: 0 });
  }
});

// Admin endpoints placeholders
app.get('/admin/stats', authenticateToken, (req, res) => {
  res.json({
    totalUsers: 0,
    totalBlogs: 0,
    totalCTFs: 0,
    totalWorkshops: 0,
    totalContacts: 0,
    totalViews: 0,
    usersChange: 0,
    blogsChange: 0,
    ctfsChange: 0,
    workshopsChange: 0,
  });
});

app.get('/admin/activity', authenticateToken, (req, res) => {
  res.json([]);
});

app.get('/admin/blogs', authenticateToken, (req, res) => {
  res.json([]);
});

app.get('/admin/ctf', authenticateToken, (req, res) => {
  res.json([]);
});

app.get('/admin/workshops', authenticateToken, (req, res) => {
  res.json([]);
});

app.get('/admin/users', authenticateToken, (req, res) => {
  res.json([]);
});

app.get('/admin/contacts', authenticateToken, (req, res) => {
  res.json([]);
});

app.listen(PORT, () => {
  console.log(`🚀 VulnHat Backend running on http://localhost:${PORT}`);
});