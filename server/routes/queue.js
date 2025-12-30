// Navbat routes
const express = require('express');
const router = express.Router();
const {
  getTodayQueue,
  getAllQueue,
  joinQueue,
  updateQueueStatus,
  cancelQueue,
  deleteQueue,
  getCurrentServing
} = require('../controllers/queueController');
const { protect } = require('../middleware/auth');

// Public
router.get('/today', getTodayQueue);
router.get('/current', getCurrentServing);
router.post('/', joinQueue);
router.put('/:id/cancel', cancelQueue);

// Admin only
router.get('/', protect, getAllQueue);
router.put('/:id/status', protect, updateQueueStatus);
router.delete('/:id', protect, deleteQueue);

module.exports = router;
