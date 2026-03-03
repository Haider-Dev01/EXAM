// server/modules/auth/auth.controller.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../../config/db');

// POST /api/auth/register
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Tous les champs sont requis (name, email, password).',
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Le mot de passe doit contenir au moins 6 caractères.',
            });
        }

        // Check if user already exists
        const [existing] = await pool.query(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                data: null,
                message: 'Un compte avec cet email existe déjà.',
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, 'recruiter']
        );

        const userId = result.insertId;

        // Generate JWT
        const token = jwt.sign(
            { id: userId, email, role: 'recruiter' },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(201).json({
            success: true,
            data: {
                token,
                user: {
                    id: userId,
                    name,
                    email,
                    role: 'recruiter',
                },
            },
            message: 'Compte créé avec succès.',
        });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur interne du serveur.',
        });
    }
};

// POST /api/auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Email et mot de passe requis.',
            });
        }

        // Find user by email
        const [users] = await pool.query(
            'SELECT id, name, email, password, role FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                data: null,
                message: 'Email ou mot de passe incorrect.',
            });
        }

        const user = users[0];

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                data: null,
                message: 'Email ou mot de passe incorrect.',
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.json({
            success: true,
            data: {
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            },
            message: 'Connexion réussie.',
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur interne du serveur.',
        });
    }
};

module.exports = { register, login };
