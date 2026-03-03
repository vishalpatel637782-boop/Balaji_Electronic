const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const router = express.Router();

// In‑memory user store (replace with DB if you prefer)
const users = [
    // Example user: username: admin, password: admin123
    {
        id: 1,
        username: 'admin',
        // bcrypt hash for "admin123"
        passwordHash: '$2a$10$7Q1hJcWz5cZxVt1Y2ZcG5e6v2ZK/6lM6ZcK9Yh5E9xQK1fFZkK7yK'
    }
];

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const passwordMatches = bcrypt.compareSync(password, user.passwordHash);
    if (!passwordMatches) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

module.exports = router;
