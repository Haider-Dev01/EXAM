// server/modules/auth/auth.middleware.js
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                data: null,
                message: 'Accès refusé. Token manquant.',
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, email, role }
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                data: null,
                message: 'Token expiré. Veuillez vous reconnecter.',
            });
        }
        return res.status(401).json({
            success: false,
            data: null,
            message: 'Token invalide.',
        });
    }
};

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({
            success: false,
            data: null,
            message: 'Accès réservé aux administrateurs.',
        });
    }
};

module.exports = { verifyToken, isAdmin };
