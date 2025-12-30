// Izohlar routes
const express = require('express');
const router = express.Router();
const { getApprovedReviews, getAllReviews, createReview, approveReview, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

// Public
router.get('/', getApprovedReviews);
router.post('/', createReview);

// Admin only
router.get('/all', protect, getAllReviews);
router.put('/:id/approve', protect, approveReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
