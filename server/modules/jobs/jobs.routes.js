// server/modules/jobs/jobs.routes.js
const express = require('express');
const router = express.Router();
const jobsController = require('./jobs.controller');
const { verifyToken } = require('../auth/auth.middleware');

// Public routes
router.get('/', jobsController.getAllJobs);
router.get('/:id', jobsController.getJobById);

// Protected routes (require authentication)
router.post('/', verifyToken, jobsController.createJob);
router.put('/:id', verifyToken, jobsController.updateJob);
router.delete('/:id', verifyToken, jobsController.deleteJob);

module.exports = router;
