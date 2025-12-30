// Xizmatlar modeli
const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  // Xizmat nomi
  name: {
    type: String,
    required: [true, 'Xizmat nomi kiritilishi shart'],
    trim: true
  },
  // Kategoriya: hair, makeup, nails
  category: {
    type: String,
    required: [true, 'Kategoriya kiritilishi shart'],
    enum: ['hair', 'makeup', 'nails']
  },
  // Xizmat tavsifi
  description: {
    type: String,
    required: [true, 'Tavsif kiritilishi shart']
  },
  // Eski narx (skidkadan oldingi)
  oldPrice: {
    type: Number,
    default: null
  },
  // Hozirgi narx (so'm)
  price: {
    type: Number,
    required: [true, 'Narx kiritilishi shart'],
    min: [0, 'Narx 0 dan kam bo\'lmasligi kerak']
  },
  // Rasm (ixtiyoriy)
  image: {
    type: String,
    default: ''
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', serviceSchema);
