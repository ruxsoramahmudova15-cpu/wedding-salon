// Service routes
const express = require('express');
const router = express.Router();
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect } = require('../middleware/auth');

// GET /api/services - Barcha xizmatlar (public)
router.get('/', getServices);

// GET /api/services/:id - Bitta xizmat (public)
router.get('/:id', getService);

// POST /api/services - Yangi xizmat (protected)
router.post('/', protect, createService);

// PUT /api/services/:id - Xizmatni yangilash (protected)
router.put('/:id', protect, updateService);

// DELETE /api/services/:id - Xizmatni o'chirish (protected)
router.delete('/:id', protect, deleteService);

module.exports = router;
