// Auth controller
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

/**
 * Admin ro'yxatdan o'tish
 * @route POST /api/auth/register
 * @access Public
 */
const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Username va parol tekshirish
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username va parol kiritilishi shart'
      });
    }

    // Username uzunligini tekshirish
    if (username.length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Username kamida 3 ta belgidan iborat bo\'lishi kerak'
      });
    }

    // Parol uzunligini tekshirish
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak'
      });
    }

    // Username mavjudligini tekshirish
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: 'Bu username allaqachon mavjud'
      });
    }

    // Yangi admin yaratish
    const admin = await Admin.create({ username, password });

    // JWT token yaratish
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      data: {
        token,
        admin: {
          id: admin._id,
          username: admin.username
        }
      }
    });
  } catch (error) {
    console.error('Register xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Admin login
 * @route POST /api/auth/login
 * @access Public
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Username va parol tekshirish
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username va parol kiritilishi shart'
      });
    }

    // Adminni topish
    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Login yoki parol noto\'g\'ri'
      });
    }

    // Parolni tekshirish
    const isMatch = await admin.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Login yoki parol noto\'g\'ri'
      });
    }

    // JWT token yaratish (24 soat)
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      data: {
        token,
        admin: {
          id: admin._id,
          username: admin.username
        }
      }
    });
  } catch (error) {
    console.error('Login xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Admin ma'lumotlarini olish
 * @route GET /api/auth/me
 * @access Private
 */
const getMe = async (req, res) => {
  try {
    const admin = await Admin.findById(req.adminId).select('-password');
    
    res.json({
      success: true,
      data: admin
    });
  } catch (error) {
    console.error('GetMe xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

module.exports = { register, login, getMe };
