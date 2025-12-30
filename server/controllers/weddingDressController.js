// Wedding Dress controller
const WeddingDress = require('../models/WeddingDress');
const fs = require('fs');
const path = require('path');

/**
 * Barcha kelin ko'ylaklarini olish
 * @route GET /api/wedding-dresses
 * @access Public
 */
const getWeddingDresses = async (req, res) => {
  try {
    const dresses = await WeddingDress.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: dresses.length,
      data: dresses
    });
  } catch (error) {
    console.error('GetWeddingDresses xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Bitta kelin ko'ylagini olish
 * @route GET /api/wedding-dresses/:id
 * @access Public
 */
const getWeddingDress = async (req, res) => {
  try {
    const dress = await WeddingDress.findById(req.params.id);
    
    if (!dress) {
      return res.status(404).json({
        success: false,
        message: 'Ko\'ylak topilmadi'
      });
    }
    
    res.json({
      success: true,
      data: dress
    });
  } catch (error) {
    console.error('GetWeddingDress xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Yangi kelin ko'ylagi yaratish
 * @route POST /api/wedding-dresses
 * @access Private
 */
const createWeddingDress = async (req, res) => {
  try {
    // Rasm yuklangan bo'lishi kerak
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Rasm yuklanmadi'
      });
    }

    const { name, description, price } = req.body;

    const dress = await WeddingDress.create({
      name,
      description: description || '',
      price,
      image: req.file.filename
    });

    res.status(201).json({
      success: true,
      data: dress
    });
  } catch (error) {
    console.error('CreateWeddingDress xatosi:', error);
    
    // Xatolik bo'lsa yuklangan rasmni o'chirish
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Rasmni o\'chirishda xatolik:', err);
      });
    }
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Kelin ko'ylagini yangilash
 * @route PUT /api/wedding-dresses/:id
 * @access Private
 */
const updateWeddingDress = async (req, res) => {
  try {
    let dress = await WeddingDress.findById(req.params.id);

    if (!dress) {
      return res.status(404).json({
        success: false,
        message: 'Ko\'ylak topilmadi'
      });
    }

    const updateData = { ...req.body };

    // Yangi rasm yuklangan bo'lsa
    if (req.file) {
      // Eski rasmni o'chirish
      const oldImagePath = path.join(__dirname, '../uploads', dress.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
      updateData.image = req.file.filename;
    }

    dress = await WeddingDress.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: dress
    });
  } catch (error) {
    console.error('UpdateWeddingDress xatosi:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Kelin ko'ylagini o'chirish
 * @route DELETE /api/wedding-dresses/:id
 * @access Private
 */
const deleteWeddingDress = async (req, res) => {
  try {
    const dress = await WeddingDress.findById(req.params.id);

    if (!dress) {
      return res.status(404).json({
        success: false,
        message: 'Ko\'ylak topilmadi'
      });
    }

    // Rasmni o'chirish
    const imagePath = path.join(__dirname, '../uploads', dress.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await WeddingDress.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Ko\'ylak o\'chirildi'
    });
  } catch (error) {
    console.error('DeleteWeddingDress xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

module.exports = {
  getWeddingDresses,
  getWeddingDress,
  createWeddingDress,
  updateWeddingDress,
  deleteWeddingDress
};
