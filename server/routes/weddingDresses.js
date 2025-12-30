// Wedding Dress routes
const express = require('express');
const router = express.Router();
const {
  getWeddingDresses,
  getWeddingDress,
  createWeddingDress,
  updateWeddingDress,
  deleteWeddingDress
} = require('../controllers/weddingDressController');
const { protect } = require('../middleware/auth');
const { upload, handleUploadError } = require('../middleware/upload');

// GET /api/wedding-dresses - Barcha ko'ylaklar (public)
router.get('/', getWeddingDresses);

// GET /api/wedding-dresses/:id - Bitta ko'ylak (public)
router.get('/:id', getWeddingDress);

// POST /api/wedding-dresses - Yangi ko'ylak (protected, with upload)
router.post('/', protect, upload.single('image'), handleUploadError, createWeddingDress);

// PUT /api/wedding-dresses/:id - Ko'ylakni yangilash (protected, optional upload)
router.put('/:id', protect, upload.single('image'), handleUploadError, updateWeddingDress);

// DELETE /api/wedding-dresses/:id - Ko'ylakni o'chirish (protected)
router.delete('/:id', protect, deleteWeddingDress);

module.exports = router;
