// Navbat modeli
const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema({
  // Navbat raqami
  queueNumber: {
    type: Number,
    required: true
  },
  // Mijoz ismi
  name: {
    type: String,
    required: [true, 'Ism kiritilishi shart'],
    trim: true
  },
  // Telefon raqami
  phone: {
    type: String,
    required: [true, 'Telefon raqami kiritilishi shart']
  },
  // Xizmat turi
  service: {
    type: String,
    required: [true, 'Xizmat turini tanlang']
  },
  // Holat: waiting, serving, completed, cancelled
  status: {
    type: String,
    enum: ['waiting', 'serving', 'completed', 'cancelled'],
    default: 'waiting'
  },
  // Taxminiy kutish vaqti (daqiqa)
  estimatedWait: {
    type: Number,
    default: 15
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Queue', queueSchema);
