// Izohlar controller
const Review = require('../models/Review');

// Tasdiqlangan izohlarni olish (mijozlar uchun)
exports.getApprovedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 });
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Barcha izohlarni olish (admin uchun)
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Yangi izoh yaratish
exports.createReview = async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.status(201).json({ success: true, data: review, message: 'Izohingiz moderatsiyadan o\'tgandan so\'ng ko\'rinadi' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Izohni tasdiqlash
exports.approveReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    if (!review) {
      return res.status(404).json({ success: false, message: 'Izoh topilmadi' });
    }
    res.json({ success: true, data: review });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Izohni o'chirish
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Izoh topilmadi' });
    }
    res.json({ success: true, message: 'Izoh o\'chirildi' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
