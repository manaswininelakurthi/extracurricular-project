const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Demo users (in-memory)
const demoUsers = [
  { id: 1, name: 'Admin User', email: 'admin@college.edu', password: '$2a$10$rYvN8ZKV8xQN0ZLGZz8rJOXXqGVqHQKhJtF4pqV.QKqY8qYJ8qYJe', role: 'admin' },
  { id: 2, name: 'John Doe', email: 'john@student.edu', password: '$2a$10$rYvN8ZKV8xQN0ZLGZz8rJOXXqGVqHQKhJtF4pqV.QKqY8qYJ8qYJe', role: 'student' }
];

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = demoUsers.find(u => u.email === email);
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/register', async (req, res) => {
  res.status(201).json({ message: 'Demo mode - registration disabled. Use test accounts.' });
});

module.exports = router;
