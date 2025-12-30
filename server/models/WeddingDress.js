// Kelin ko'ylaklari modeli
const mongoose = require('mongoose');

const weddingDressSchema = new mongoose.Schema({
  // Ko'ylak nomi (ixtiyoriy)
  name: {
    type: String,
    default: '',
    trim: true
  },
  // Tavsif
  description: {
    type: String,
    default: ''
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

module.exports = mongoose.model('WeddingDress', weddingDressSchema);
