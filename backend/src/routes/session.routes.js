const express = require('express');
const router = express.Router();
const { createSession, getSessions, joinSession } = require('../controllers/session.controller');
const auth = require('../middleware/auth.middleware');
const jwt = require('jsonwebtoken');

// Middleware to optionally get user ID from token without blocking
const optionalAuth = (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.replace('Bearer ', '');
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
            req.userId = decoded.userId;
        }
    } catch (error) {
        // Just continue without userId if token is invalid
    }
    next();
};

router.get('/', optionalAuth, getSessions);
router.post('/', auth, createSession);
router.post('/:id/join', auth, joinSession);

module.exports = router;
