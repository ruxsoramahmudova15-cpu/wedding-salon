// Auth routes
const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// POST /api/auth/register - Admin ro'yxatdan o'tish
router.post('/register', register);

// POST /api/auth/login - Admin login
router.post('/login', login);

// GET /api/auth/me - Admin ma'lumotlari (protected)
router.get('/me', protect, getMe);

module.exports = router;
