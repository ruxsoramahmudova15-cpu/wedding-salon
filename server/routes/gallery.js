// Gallery routes
const express = require('express');
const router = express.Router();
const {
  getGallery,
  uploadGalleryImage,
  deleteGalleryImage
} = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const { upload, handleUploadError } = require('../middleware/upload');

// GET /api/gallery - Barcha rasmlar (public)
router.get('/', getGallery);

// POST /api/gallery - Rasm yuklash (protected, with upload)
router.post('/', protect, upload.single('image'), handleUploadError, uploadGalleryImage);

// DELETE /api/gallery/:id - Rasmni o'chirish (protected)
router.delete('/:id', protect, deleteGalleryImage);

module.exports = router;
