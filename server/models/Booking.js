// Bron qilish modeli
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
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
  // Sana
  date: {
    type: Date,
    required: [true, 'Sanani tanlang']
  },
  // Vaqt
  time: {
    type: String,
    required: [true, 'Vaqtni tanlang']
  },
  // Izoh
  note: {
    type: String,
    default: ''
  },
  // Holat: pending, confirmed, completed, cancelled
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
