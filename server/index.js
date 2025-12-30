// Asosiy server fayli
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Express ilovasini yaratish
const app = express();

// MongoDB ga ulanish
connectDB();

// Middleware
app.use(cors()); // CORS yoqish
app.use(express.json()); // JSON parser
app.use(express.urlencoded({ extended: true })); // URL encoded parser

// Statik fayllar uchun
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/images', express.static(path.join(__dirname, '../images')));
app.use('/client', express.static(path.join(__dirname, '../client')));
app.use('/admin', express.static(path.join(__dirname, '../admin')));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/services', require('./routes/services'));
app.use('/api/wedding-dresses', require('./routes/weddingDresses'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/queue', require('./routes/queue'));

// Asosiy sahifa
app.get('/', (req, res) => {
  res.redirect('/client/index.html');
});

// 404 xatolik
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Sahifa topilmadi' });
});

// Xatoliklarni ushlash
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server xatosi' });
});

// Serverni ishga tushirish
const PORT = process.env.PORT || 5000;

// Test uchun export
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server ${PORT} portda ishlamoqda`);
  });
}

module.exports = app;
