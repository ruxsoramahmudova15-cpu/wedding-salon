// Admin modeli
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  // Admin username
  username: {
    type: String,
    required: [true, 'Username kiritilishi shart'],
    unique: true,
    trim: true
  },
  // Parol (hashed)
  password: {
    type: String,
    required: [true, 'Parol kiritilishi shart'],
    minlength: [6, 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak']
  },
  // Yaratilgan vaqt
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Parolni saqlashdan oldin hash qilish
adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Parolni tekshirish metodi
adminSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Admin', adminSchema);
