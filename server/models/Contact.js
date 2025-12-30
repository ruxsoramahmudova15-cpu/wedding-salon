// Aloqa modeli
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  // Mijoz ismi
  name: {
    type: String,
    required: [true, 'Ism kiritilishi shart'],
    trim: true
  },
  // Email
  email: {
    type: String,
    required: [true, 'Email kiritilishi shart'],
    match: [/^\S+@\S+\.\S+$/, 'Email formati noto\'g\'ri']
  },
  // Telefon raqam
  phone: {
    type: String,
    required: [true, 'Telefon kiritilishi shart']
  },
  // Xabar
  message: {
    type: String,
    required: [true, 'Xabar kiritilishi shart']
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Contact', contactSchema);
