// Contact routes
const express = require('express');
const router = express.Router();
const {
  submitContact,
  getContacts,
  deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/auth');

// POST /api/contact - Aloqa formasi (public)
router.post('/', submitContact);

// GET /api/contact - Barcha xabarlar (protected)
router.get('/', protect, getContacts);

// DELETE /api/contact/:id - Xabarni o'chirish (protected)
router.delete('/:id', protect, deleteContact);

module.exports = router;
