// JWT autentifikatsiya middleware
const jwt = require('jsonwebtoken');

/**
 * JWT tokenni tekshirish middleware
 * Protected route'lar uchun ishlatiladi
 */
const protect = async (req, res, next) => {
  let token;

  // Authorization headerdan tokenni olish
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Token ni ajratib olish
      token = req.headers.authorization.split(' ')[1];

      // Tokenni tekshirish
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Admin ID ni request ga qo'shish
      req.adminId = decoded.id;

      next();
    } catch (error) {
      console.error('Token xatosi:', error.message);
      return res.status(401).json({
        success: false,
        message: 'Token yaroqsiz yoki muddati tugagan'
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token topilmadi, avtorizatsiya talab qilinadi'
    });
  }
};

module.exports = { protect };
