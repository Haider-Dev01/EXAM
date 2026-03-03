// server/modules/jobs/jobs.controller.js
const pool = require('../../config/db');

// GET /api/jobs → Liste des jobs ouverts (public)
const getAllJobs = async (req, res) => {
    try {
        const [jobs] = await pool.query(
            `SELECT 
                id, title, description, requirements, location, 
                contract_type, status, created_by, created_at
            FROM jobs
            WHERE status = 'open'
            ORDER BY created_at DESC`
        );

        res.json({
            success: true,
            data: jobs,
            message: `${jobs.length} offres d'emploi trouvées`
        });
    } catch (err) {
        console.error('getAllJobs error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur lors de la récupération des offres.'
        });
    }
};

// GET /api/jobs/:id → Détail d'une offre (public)
const getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validation
        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'ID invalide.'
            });
        }

        const [jobs] = await pool.query(
            `SELECT 
                id, title, description, requirements, location, 
                contract_type, status, created_by, created_at
            FROM jobs
            WHERE id = ?`,
            [id]
        );

        if (jobs.length === 0) {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'Offre d\'emploi non trouvée.'
            });
        }

        const job = jobs[0];

        // Récupérer le nombre de candidatures
        const [appCount] = await pool.query(
            'SELECT COUNT(*) as count FROM applications WHERE job_id = ?',
            [id]
        );

        job.applicationsCount = appCount[0].count;

        res.json({
            success: true,
            data: job,
            message: 'Offre d\'emploi trouvée.'
        });
    } catch (err) {
        console.error('getJobById error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur lors de la récupération de l\'offre.'
        });
    }
};

// POST /api/jobs → Créer une nouvelle offre (protégé verifyToken)
const createJob = async (req, res) => {
    try {
        const { title, description, requirements, location, contract_type } = req.body;
        const createdBy = req.user.id;

        // Validation des champs
        if (!title || !description || !requirements) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Titre, description, et requirements sont requis.'
            });
        }

        if (title.length < 5) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Le titre doit contenir au minimum 5 caractères.'
            });
        }

        if (description.length < 20) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'La description doit contenir au minimum 20 caractères.'
            });
        }

        // Validation contract_type
        const validTypes = ['CDI', 'CDD', 'Stage', 'Freelance'];
        const finalContractType = contract_type && validTypes.includes(contract_type) ? contract_type : 'CDI';
        const finalLocation = location || 'Tunis';

        // Insert into DB
        const [result] = await pool.query(
            `INSERT INTO jobs (title, description, requirements, location, contract_type, created_by, status)
             VALUES (?, ?, ?, ?, ?, ?, 'open')`,
            [title, description, requirements, finalLocation, finalContractType, createdBy]
        );

        const jobId = result.insertId;

        const [newJob] = await pool.query(
            'SELECT * FROM jobs WHERE id = ?',
            [jobId]
        );

        res.status(201).json({
            success: true,
            data: newJob[0],
            message: 'Offre d\'emploi créée avec succès.'
        });
    } catch (err) {
        console.error('createJob error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur lors de la création de l\'offre.'
        });
    }
};

// PUT /api/jobs/:id → Modifier une offre (protégé)
const updateJob = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, requirements, location, contract_type, status } = req.body;
        const userId = req.user.id;

        // Validation de l'ID
        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'ID invalide.'
            });
        }

        // Vérifier que le job existe
        const [jobs] = await pool.query(
            'SELECT * FROM jobs WHERE id = ?',
            [id]
        );

        if (jobs.length === 0) {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'Offre d\'emploi non trouvée.'
            });
        }

        const job = jobs[0];

        // Vérifier que l'utilisateur est propriétaire ou admin
        if (job.created_by !== userId && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                data: null,
                message: 'Vous n\'avez pas la permission de modifier cette offre.'
            });
        }

        // Validation des champs à jour
        const updates = {};
        if (title) {
            if (title.length < 5) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: 'Le titre doit contenir au minimum 5 caractères.'
                });
            }
            updates.title = title;
        }

        if (description) {
            if (description.length < 20) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: 'La déscription doit contenir au minimum 20 caractères.'
                });
            }
            updates.description = description;
        }

        if (requirements) {
            updates.requirements = requirements;
        }

        if (location) {
            updates.location = location;
        }

        if (contract_type) {
            const validTypes = ['CDI', 'CDD', 'Stage', 'Freelance'];
            if (validTypes.includes(contract_type)) {
                updates.contract_type = contract_type;
            }
        }

        if (status) {
            const validStatus = ['open', 'closed'];
            if (validStatus.includes(status)) {
                updates.status = status;
            }
        }

        // Si aucun champ n'a été fourni
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Aucun champ à mettre à jour.'
            });
        }

        // Construire la requête UPDATE dynamiquement
        const setClause = Object.keys(updates).map(key => `${key} = ?`).join(', ');
        const values = [...Object.values(updates), id];

        await pool.query(
            `UPDATE jobs SET ${setClause} WHERE id = ?`,
            values
        );

        // Récupérer et retourner le job mis à jour
        const [updatedJob] = await pool.query(
            'SELECT * FROM jobs WHERE id = ?',
            [id]
        );

        res.json({
            success: true,
            data: updatedJob[0],
            message: 'Offre d\'emploi modifiée avec succès.'
        });
    } catch (err) {
        console.error('updateJob error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur lors de la modification de l\'offre.'
        });
    }
};

// DELETE /api/jobs/:id → Supprimer une offre (protégé)
const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Validation de l'ID
        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'ID invalide.'
            });
        }

        // Vérifier que le job existe
        const [jobs] = await pool.query(
            'SELECT * FROM jobs WHERE id = ?',
            [id]
        );

        if (jobs.length === 0) {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'Offre d\'emploi non trouvée.'
            });
        }

        const job = jobs[0];

        // Vérifier que l'utilisateur est propriétaire ou admin
        if (job.created_by !== userId && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                data: null,
                message: 'Vous n\'avez pas la permission de supprimer cette offre.'
            });
        }

        // Supprimer (CASCADE delete les applications)
        await pool.query('DELETE FROM jobs WHERE id = ?', [id]);

        res.json({
            success: true,
            data: { id },
            message: 'Offre d\'emploi supprimée avec succès.'
        });
    } catch (err) {
        console.error('deleteJob error:', err);
        res.status(500).json({
            success: false,
            data: null,
            message: 'Erreur lors de la suppression de l\'offre.'
        });
    }
};

module.exports = {
    getAllJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob
};
