// Navbat controller
const Queue = require('../models/Queue');

// Bugungi navbatlarni olish
exports.getTodayQueue = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const queue = await Queue.find({
      createdAt: { $gte: today },
      status: { $in: ['waiting', 'serving'] }
    }).sort({ queueNumber: 1 });
    
    res.json({ success: true, count: queue.length, data: queue });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Barcha navbatlarni olish (admin)
exports.getAllQueue = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const queue = await Queue.find({
      createdAt: { $gte: today }
    }).sort({ createdAt: -1 });
    
    res.json({ success: true, count: queue.length, data: queue });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Navbatga yozilish
exports.joinQueue = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Bugungi oxirgi navbat raqamini olish
    const lastQueue = await Queue.findOne({
      createdAt: { $gte: today }
    }).sort({ queueNumber: -1 });
    
    const queueNumber = lastQueue ? lastQueue.queueNumber + 1 : 1;
    
    // Kutish vaqtini hisoblash (har bir kishi uchun 15 daqiqa)
    const waitingCount = await Queue.countDocuments({
      createdAt: { $gte: today },
      status: 'waiting'
    });
    const estimatedWait = waitingCount * 15;
    
    const queue = await Queue.create({
      ...req.body,
      queueNumber,
      estimatedWait
    });
    
    res.status(201).json({ 
      success: true, 
      data: queue,
      message: `Sizning navbat raqamingiz: ${queueNumber}. Taxminiy kutish vaqti: ${estimatedWait} daqiqa`
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Navbat holatini yangilash
exports.updateQueueStatus = async (req, res) => {
  try {
    const queue = await Queue.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!queue) {
      return res.status(404).json({ success: false, message: 'Navbat topilmadi' });
    }
    res.json({ success: true, data: queue });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Navbatni bekor qilish
exports.cancelQueue = async (req, res) => {
  try {
    const queue = await Queue.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    if (!queue) {
      return res.status(404).json({ success: false, message: 'Navbat topilmadi' });
    }
    res.json({ success: true, message: 'Navbat bekor qilindi' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Navbatni o'chirish
exports.deleteQueue = async (req, res) => {
  try {
    const queue = await Queue.findByIdAndDelete(req.params.id);
    if (!queue) {
      return res.status(404).json({ success: false, message: 'Navbat topilmadi' });
    }
    res.json({ success: true, message: 'Navbat o\'chirildi' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Hozirgi xizmat ko'rsatilayotgan navbat
exports.getCurrentServing = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const serving = await Queue.findOne({
      createdAt: { $gte: today },
      status: 'serving'
    });
    
    const waiting = await Queue.countDocuments({
      createdAt: { $gte: today },
      status: 'waiting'
    });
    
    res.json({ 
      success: true, 
      data: {
        currentServing: serving ? serving.queueNumber : 0,
        waitingCount: waiting
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
