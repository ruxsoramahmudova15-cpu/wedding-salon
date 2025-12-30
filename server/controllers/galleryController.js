// Gallery controller
const Gallery = require('../models/Gallery');
const fs = require('fs');
const path = require('path');

/**
 * Barcha galereya rasmlarini olish
 * @route GET /api/gallery
 * @access Public
 */
const getGallery = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: images.length,
      data: images
    });
  } catch (error) {
    console.error('GetGallery xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Galereya rasmi yuklash
 * @route POST /api/gallery
 * @access Private
 */
const uploadGalleryImage = async (req, res) => {
  try {
    // Rasm yuklangan bo'lishi kerak
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Rasm yuklanmadi'
      });
    }

    const { title } = req.body;

    if (!title) {
      // Rasmni o'chirish
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Rasmni o\'chirishda xatolik:', err);
      });
      return res.status(400).json({
        success: false,
        message: 'Sarlavha kiritilishi shart'
      });
    }

    const image = await Gallery.create({
      title,
      image: req.file.filename
    });

    res.status(201).json({
      success: true,
      data: image
    });
  } catch (error) {
    console.error('UploadGalleryImage xatosi:', error);
    
    // Xatolik bo'lsa yuklangan rasmni o'chirish
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Rasmni o\'chirishda xatolik:', err);
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Galereya rasmini o'chirish
 * @route DELETE /api/gallery/:id
 * @access Private
 */
const deleteGalleryImage = async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Rasm topilmadi'
      });
    }

    // Rasmni fayldan o'chirish
    const imagePath = path.join(__dirname, '../uploads', image.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await Gallery.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Rasm o\'chirildi'
    });
  } catch (error) {
    console.error('DeleteGalleryImage xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

module.exports = {
  getGallery,
  uploadGalleryImage,
  deleteGalleryImage
};
