const express = require('express');
const router = express.Router();
const db = require('../database');

router.post('/', (req, res) => {
    const { name, phone, product, message } = req.body;
    const query = 'INSERT INTO inquiries (name, phone, product, message) VALUES (?, ?, ?, ?)';

    db.query(query, [name, phone, product, message], (err, results) => {
        if (err) {
            console.error('Database error:', err.message);
            return res.status(500).json({ error: 'Failed to save inquiry to MySQL' });
        }
        res.json({ status: 'ok', id: results.insertId });
    });
});

module.exports = router;
