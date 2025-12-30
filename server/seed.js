// Database seed script
// Boshlang'ich ma'lumotlarni yaratish

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Models
const Admin = require('./models/Admin');
const Service = require('./models/Service');
const WeddingDress = require('./models/WeddingDress');
const Gallery = require('./models/Gallery');

// MongoDB ulanish
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB ulandi');
  } catch (error) {
    console.error('MongoDB xatosi:', error);
    process.exit(1);
  }
};

// Seed data
const seedData = async () => {
  try {
    // Eski ma'lumotlarni o'chirish
    await Admin.deleteMany({});
    await Service.deleteMany({});
    console.log('Eski ma\'lumotlar o\'chirildi');

    // Admin yaratish
    const admin = await Admin.create({
      username: 'admin',
      password: 'admin123'
    });
    console.log('Admin yaratildi:', admin.username);

    // Xizmatlar yaratish (skidkalar bilan)
    const services = await Service.insertMany([
      // ===== SOCH TURMAKLARI =====
      {
        name: 'Oddiy soch turmak',
        category: 'hair',
        description: 'Kundalik hayot uchun oddiy va chiroyli soch turmak',
        oldPrice: 70000,
        price: 50000
      },
      {
        name: 'To\'y soch turmagi',
        category: 'hair',
        description: 'To\'y va bayramlar uchun maxsus soch turmak',
        oldPrice: 280000,
        price: 200000
      },
      {
        name: 'Soch bo\'yash',
        category: 'hair',
        description: 'Professional soch bo\'yash xizmati',
        oldPrice: 200000,
        price: 150000
      },
      {
        name: 'Soch kesish',
        category: 'hair',
        description: 'Zamonaviy uslubda soch kesish',
        oldPrice: 50000,
        price: 30000
      },
      {
        name: 'Soch davolash',
        category: 'hair',
        description: 'Sochlarni professional davolash va parvarish',
        oldPrice: 180000,
        price: 120000
      },
      {
        name: 'Keratin davolash',
        category: 'hair',
        description: 'Sochlarni keratin bilan tekislash va davolash',
        oldPrice: 500000,
        price: 350000
      },
      
      // ===== MAKE-UP (20+ xizmat) =====
      {
        name: 'Kundalik makiyaj',
        category: 'makeup',
        description: 'Yengil va tabiiy kundalik makiyaj',
        oldPrice: 120000,
        price: 80000
      },
      {
        name: 'Kechki makiyaj',
        category: 'makeup',
        description: 'Maxsus tadbirlar uchun kechki makiyaj',
        oldPrice: 180000,
        price: 120000
      },
      {
        name: 'Kelin makiyaji',
        category: 'makeup',
        description: 'To\'y kuni uchun professional kelin makiyaji',
        oldPrice: 450000,
        price: 300000
      },
      {
        name: 'Qosh shakllantirish',
        category: 'makeup',
        description: 'Qoshlarni professional shakllantirish',
        oldPrice: 40000,
        price: 25000
      },
      {
        name: 'Smoky eyes makiyaj',
        category: 'makeup',
        description: 'Klassik smoky eyes ko\'z makiyaji',
        oldPrice: 150000,
        price: 100000
      },
      {
        name: 'Nude makiyaj',
        category: 'makeup',
        description: 'Tabiiy va yengil nude uslubdagi makiyaj',
        oldPrice: 100000,
        price: 70000
      },
      {
        name: 'Glam makiyaj',
        category: 'makeup',
        description: 'Yorqin va hashamatli glam makiyaj',
        oldPrice: 200000,
        price: 150000
      },
      {
        name: 'Retro makiyaj',
        category: 'makeup',
        description: '50-60 yillar uslubidagi retro makiyaj',
        oldPrice: 180000,
        price: 130000
      },
      {
        name: 'Korean makiyaj',
        category: 'makeup',
        description: 'Koreys uslubidagi glass skin makiyaj',
        oldPrice: 160000,
        price: 110000
      },
      {
        name: 'Arabic makiyaj',
        category: 'makeup',
        description: 'Arab uslubidagi yorqin ko\'z makiyaji',
        oldPrice: 220000,
        price: 160000
      },
      {
        name: 'Contouring makiyaj',
        category: 'makeup',
        description: 'Yuz shaklini o\'zgartiruvchi konturing',
        oldPrice: 140000,
        price: 95000
      },
      {
        name: 'Airbrush makiyaj',
        category: 'makeup',
        description: 'Airbrush texnikasi bilan professional makiyaj',
        oldPrice: 350000,
        price: 250000
      },
      {
        name: 'HD makiyaj',
        category: 'makeup',
        description: 'Kamera uchun HD sifatli makiyaj',
        oldPrice: 280000,
        price: 200000
      },
      {
        name: 'Fotosessiya makiyaji',
        category: 'makeup',
        description: 'Professional fotosessiya uchun makiyaj',
        oldPrice: 250000,
        price: 180000
      },
      {
        name: 'Video shooting makiyaj',
        category: 'makeup',
        description: 'Video suratga olish uchun maxsus makiyaj',
        oldPrice: 300000,
        price: 220000
      },
      {
        name: 'Kiprik uzaytirish',
        category: 'makeup',
        description: 'Sun\'iy kipriklar bilan uzaytirish',
        oldPrice: 120000,
        price: 80000
      },
      {
        name: 'Kiprik laminatsiya',
        category: 'makeup',
        description: 'Kipriklarni laminatsiya qilish',
        oldPrice: 150000,
        price: 100000
      },
      {
        name: 'Qosh laminatsiya',
        category: 'makeup',
        description: 'Qoshlarni laminatsiya va shakllantirish',
        oldPrice: 100000,
        price: 70000
      },
      {
        name: 'Qosh bo\'yash (Henna)',
        category: 'makeup',
        description: 'Qoshlarni henna bilan bo\'yash',
        oldPrice: 80000,
        price: 50000
      },
      {
        name: 'Lab kontur',
        category: 'makeup',
        description: 'Lablarni konturlash va shakllantirish',
        oldPrice: 60000,
        price: 40000
      },
      {
        name: 'Express makiyaj',
        category: 'makeup',
        description: '15 daqiqada tezkor makiyaj',
        oldPrice: 80000,
        price: 50000
      },
      {
        name: 'Makiyaj darsi',
        category: 'makeup',
        description: 'Individual makiyaj qilish bo\'yicha dars',
        oldPrice: 400000,
        price: 280000
      },
      {
        name: 'Kelin + Kuyov makiyaji',
        category: 'makeup', 
        description: 'Kelin va kuyov uchun to\'liq makiyaj',
        oldPrice: 600000,
        price: 450000
      },
      
      // ===== MANIKYUR/PEDIKYUR =====
      {
        name: 'Klassik manikyur',
        category: 'nails',
        description: 'An\'anaviy manikyur xizmati',
        oldPrice: 60000,
        price: 40000
      },
      {
        name: 'Gel lak',
        category: 'nails',
        description: 'Gel lak bilan tirnoq bezash',
        oldPrice: 100000,
        price: 70000
      },
      {
        name: 'Pedikyur',
        category: 'nails',
        description: 'Professional pedikyur xizmati',
        oldPrice: 90000,
        price: 60000
      },
      {
        name: 'Nail art',
        category: 'nails',
        description: 'Tirnoqlarga maxsus dizayn',
        oldPrice: 150000,
        price: 100000
      },
      {
        name: 'Tirnoq uzaytirish',
        category: 'nails',
        description: 'Gel yoki akril bilan tirnoq uzaytirish',
        oldPrice: 200000,
        price: 140000
      },
      {
        name: 'French manikyur',
        category: 'nails',
        description: 'Klassik french uslubidagi manikyur',
        oldPrice: 120000,
        price: 85000
      }
    ]);
    console.log(`${services.length} ta xizmat yaratildi`);

    // Kelin ko'ylaklarini yaratish (lokal rasmlar bilan, ismsiz)
    await WeddingDress.deleteMany({});
    const dresses = await WeddingDress.insertMany([
      { oldPrice: 3500000, price: 2500000, image: '/images/download.jpg' },
      { oldPrice: 4800000, price: 3500000, image: '/images/download (1).jpg' },
      { oldPrice: 3800000, price: 2800000, image: '/images/download (2).jpg' },
      { oldPrice: 2500000, price: 1800000, image: '/images/download (3).jpg' },
      { oldPrice: 6000000, price: 4500000, image: '/images/download (4).jpg' },
      { oldPrice: 4200000, price: 3200000, image: '/images/download (5).jpg' },
      { oldPrice: 5500000, price: 4000000, image: '/images/download (6).jpg' },
      { oldPrice: 7000000, price: 5200000, image: '/images/download (7).jpg' },
      { oldPrice: 8500000, price: 6500000, image: '/images/download (8).jpg' },
      { oldPrice: 3200000, price: 2400000, image: '/images/download (9).jpg' },
      { oldPrice: 4500000, price: 3300000, image: '/images/download (10).jpg' },
      { oldPrice: 5800000, price: 4200000, image: '/images/download (11).jpg' },
      { oldPrice: 3000000, price: 2200000, image: '/images/images.jpg' },
      { oldPrice: 4000000, price: 2900000, image: '/images/images (1).jpg' },
      { oldPrice: 9000000, price: 7000000, image: '/images/images (2).jpg' }
    ]);
    console.log(`${dresses.length} ta kelin ko\'ylagi yaratildi`);

    // Galereya rasmlarini yaratish
    await Gallery.deleteMany({});
    const galleryImages = await Gallery.insertMany([
      // ===== SOCH TURMAKLARI =====
      {
        title: 'To\'y soch turmagi',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600'
      },
      {
        title: 'Zamonaviy soch turmak',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600'
      },
      {
        title: 'Kelin soch turmagi',
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600'
      },
      {
        title: 'Elegant soch turmak',
        image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600'
      },
      {
        title: 'Romantik soch turmak',
        image: 'https://images.unsplash.com/photo-1523263685509-57c1d050d19b?w=600'
      },
      {
        title: 'Klassik soch uslubi',
        image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600'
      },
      
      // ===== MAKIYAJ =====
      {
        title: 'Kelin makiyaji',
        image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600'
      },
      {
        title: 'Kechki makiyaj',
        image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600'
      },
      {
        title: 'Tabiiy makiyaj',
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600'
      },
      {
        title: 'Professional makiyaj',
        image: 'https://images.unsplash.com/photo-1503236823255-94609f598e71?w=600'
      },
      {
        title: 'Glam makiyaj',
        image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?w=600'
      },
      {
        title: 'Smoky eyes',
        image: 'https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?w=600'
      },
      {
        title: 'Nude makiyaj',
        image: 'https://images.unsplash.com/photo-1588006173527-6fa9e849c3c9?w=600'
      },
      {
        title: 'Fotosessiya makiyaji',
        image: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600'
      },
      
      // ===== MANIKYUR =====
      {
        title: 'Gel lak manikyur',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600'
      },
      {
        title: 'Nail art dizayn',
        image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600'
      },
      {
        title: 'French manikyur',
        image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600'
      },
      {
        title: 'Klassik manikyur',
        image: 'https://images.unsplash.com/photo-1610992015732-2449b0dd2b8f?w=600'
      },
      {
        title: 'Ombre manikyur',
        image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600'
      },
      {
        title: 'Pedikyur',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600'
      }
    ]);
    console.log(`${galleryImages.length} ta galereya rasmi yaratildi`);

    console.log('\n✅ Seed muvaffaqiyatli yakunlandi!');
    console.log('\nAdmin login ma\'lumotlari:');
    console.log('Username: admin');
    console.log('Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('Seed xatosi:', error);
    process.exit(1);
  }
};

// Ishga tushirish
connectDB().then(seedData);
