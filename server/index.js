// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./config/db');

// Import route modules
const authRoutes = require('./modules/auth/auth.routes');
const jobsRoutes = require('./modules/jobs/jobs.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/api/health', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 AS ok');
        res.json({ success: true, data: rows[0], message: 'Server and DB connected' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, data: null, message: 'Database connection failed' });
    }
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobsRoutes);
// app.use('/api/applications', appRoutes);     // Étape 4
// app.use('/api/matching', matchingRoutes);    // Étape 5

// Start server
app.listen(PORT, async () => {
    try {
        const [rows] = await pool.query('SELECT 1');
        console.log('✅ Connected to MySQL database');
    } catch (err) {
        console.error('❌ MySQL connection failed:', err.message);
    }
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
