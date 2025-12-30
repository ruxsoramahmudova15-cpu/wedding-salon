// Izohlar modeli
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  // Mijoz ismi
  name: {
    type: String,
    required: [true, 'Ism kiritilishi shart'],
    trim: true
  },
  // Reyting (1-5)
  rating: {
    type: Number,
    required: [true, 'Reyting kiritilishi shart'],
    min: 1,
    max: 5
  },
  // Izoh matni
  comment: {
    type: String,
    required: [true, 'Izoh yozing']
  },
  // Tasdiqlangan
  approved: {
    type: Boolean,
    default: false
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Review', reviewSchema);
