// Service controller
const Service = require('../models/Service');

/**
 * Barcha xizmatlarni olish
 * @route GET /api/services
 * @access Public
 */
const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ category: 1, createdAt: -1 });
    
    res.json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    console.error('GetServices xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Bitta xizmatni olish
 * @route GET /api/services/:id
 * @access Public
 */
const getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Xizmat topilmadi'
      });
    }
    
    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    console.error('GetService xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

/**
 * Yangi xizmat yaratish
 * @route POST /api/services
 * @access Private
 */
const createService = async (req, res) => {
  try {
    const { name, category, description, price, image } = req.body;

    const service = await Service.create({
      name,
      category,
      description,
      price,
      image: image || ''
    });

    res.status(201).json({
      success: true,
      data: service
    });
  } catch (error) {
    console.error('CreateService xatosi:', error);
    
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
 * Xizmatni yangilash
 * @route PUT /api/services/:id
 * @access Private
 */
const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Xizmat topilmadi'
      });
    }

    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    console.error('UpdateService xatosi:', error);
    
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
 * Xizmatni o'chirish
 * @route DELETE /api/services/:id
 * @access Private
 */
const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Xizmat topilmadi'
      });
    }

    res.json({
      success: true,
      message: 'Xizmat o\'chirildi'
    });
  } catch (error) {
    console.error('DeleteService xatosi:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi'
    });
  }
};

module.exports = {
  getServices,
  getService,
  createService,
  updateService,
  deleteService
};
