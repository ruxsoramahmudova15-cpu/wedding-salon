// Bron qilish routes
const express = require('express');
const router = express.Router();
const { getBookings, createBooking, updateBookingStatus, deleteBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

// Public
router.post('/', createBooking);

// Admin only
router.get('/', protect, getBookings);
router.put('/:id/status', protect, updateBookingStatus);
router.delete('/:id', protect, deleteBooking);

module.exports = router;
