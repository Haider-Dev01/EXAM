const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const { calculateScore } = require('./matching.service');
const verifyToken = require('../auth/auth.middleware');

// Calculer et stocker le score
router.post('/score/:applicationId', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT a.skills, j.requirements 
       FROM applications a 
       JOIN jobs j ON a.job_id = j.id 
       WHERE a.id = ?`, [req.params.applicationId]
    );
    const score = calculateScore(rows[0].requirements, rows[0].skills);
    await db.query(`UPDATE applications SET score = ? WHERE id = ?`, [score, req.params.applicationId]);
    res.json({ success: true, data: { score } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Top candidats par job
router.get('/top/:jobId', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT * FROM applications WHERE job_id = ? ORDER BY score DESC`, [req.params.jobId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;