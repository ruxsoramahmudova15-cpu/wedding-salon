// Galereya modeli
const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  // Rasm sarlavhasi
  title: {
    type: String,
    required: [true, 'Sarlavha kiritilishi shart'],
    trim: true
  },
  // Rasm fayl nomi
  image: {
    type: String,
    required: [true, 'Rasm kiritilishi shart']
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Gallery', gallerySchema);
