const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../db/connection');

// ✅ Signup Route
router.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.query(sql, [name, email, hashedPassword], (err) => {
        if (err) return res.status(500).send('Error: User may already exist');
        res.send('Signup successful!');
    });
});

// ✅ Login Route
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) return res.status(500).send('Server error');
        if (results.length === 0) return res.status(401).send('User not found');

        const user = results[0];
        const isValid = bcrypt.compareSync(password, user.password);

        if (!isValid) return res.status(401).send('Invalid password');
        res.send('Login successful!');
    });
});

// ✅ Forgot Password Route
router.post('/forgot', (req, res) => {
    const { email, newPassword } = req.body;

    const hashedPassword = bcrypt.hashSync(newPassword, 10);

    db.query('UPDATE users SET password = ? WHERE email = ?', [hashedPassword, email], (err, result) => {
        if (err) return res.status(500).send('Server error');
        if (result.affectedRows === 0) return res.status(404).send('Email not found');
        res.send('Password updated successfully');
    });
});

module.exports = router;
