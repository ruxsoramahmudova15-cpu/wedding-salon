// Multer fayl yuklash middleware
const multer = require('multer');
const path = require('path');

// Saqlash konfiguratsiyasi
const storage = multer.diskStorage({
  // Saqlash joyi
  destination: function(req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  // Fayl nomi
  filename: function(req, file, cb) {
    // Unikal nom yaratish: timestamp + original nom
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

// Fayl filteri - faqat rasm fayllar
const fileFilter = (req, file, cb) => {
  // Ruxsat berilgan formatlar
  const allowedTypes = /jpeg|jpg|png/;
  
  // Extension tekshirish
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  
  // MIME type tekshirish
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Faqat JPG, JPEG, PNG formatlar qabul qilinadi'), false);
  }
};

// Multer konfiguratsiyasi
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Xatoliklarni ushlash middleware
const handleUploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'Fayl hajmi 5MB dan oshmasligi kerak'
      });
    }
    return res.status(400).json({
      success: false,
      message: err.message
    });
  } else if (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
  next();
};

module.exports = { upload, handleUploadError };
