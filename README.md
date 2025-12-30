# 💄 Beauty Salon - Go'zallik Saloni

Go'zallik saloni uchun to'liq web-loyiha. Frontend, Backend va Admin Panel.

## 📋 Loyiha tarkibi

```
beauty-salon/
├── client/          # Foydalanuvchi interfeysi (HTML/CSS/JS)
├── admin/           # Admin panel
├── server/          # Backend (Node.js + Express)
│   ├── config/      # Konfiguratsiya
│   ├── controllers/ # Controllerlar
│   ├── middleware/  # Middleware (auth, upload)
│   ├── models/      # Mongoose modellar
│   ├── routes/      # API routes
│   └── uploads/     # Yuklangan rasmlar
├── package.json
└── .env
```

## 🚀 Ishga tushirish

### 1. Dependencies o'rnatish

```bash
npm install
```

### 2. MongoDB o'rnatish

MongoDB kompyuteringizda o'rnatilgan bo'lishi kerak.
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) dan yuklab oling
- Yoki MongoDB Atlas (cloud) dan foydalaning

### 3. Environment sozlash

`.env` faylini tekshiring:

```env
MONGODB_URI=mongodb://localhost:27017/beauty-salon
JWT_SECRET=beauty_salon_secret_key_2024
PORT=5000
```

### 4. Database seed (boshlang'ich ma'lumotlar)

```bash
npm run seed
```

Bu buyruq:
- Admin foydalanuvchi yaratadi (admin/admin123)
- Namuna xizmatlarni qo'shadi

### 5. Serverni ishga tushirish

**Development rejimida:**
```bash
npm run dev
```

**Production rejimida:**
```bash
npm start
```

### 6. Brauzerda ochish

- **Client:** http://localhost:5000/client/
- **Admin Panel:** http://localhost:5000/admin/login.html

## 🔐 Admin Panel

**Login ma'lumotlari:**
- Username: `admin`
- Password: `admin123`

**Imkoniyatlar:**
- Xizmatlarni boshqarish (qo'shish, tahrirlash, o'chirish)
- Kelin ko'ylaklarini boshqarish (rasm yuklash)
- Galereya rasmlarini boshqarish
- Aloqa xabarlarini ko'rish

## 📡 API Endpoints

### Auth
- `POST /api/auth/login` - Admin login

### Services
- `GET /api/services` - Barcha xizmatlar
- `POST /api/services` - Xizmat qo'shish (protected)
- `PUT /api/services/:id` - Xizmat yangilash (protected)
- `DELETE /api/services/:id` - Xizmat o'chirish (protected)

### Wedding Dresses
- `GET /api/wedding-dresses` - Barcha ko'ylaklar
- `POST /api/wedding-dresses` - Ko'ylak qo'shish (protected)
- `PUT /api/wedding-dresses/:id` - Ko'ylak yangilash (protected)
- `DELETE /api/wedding-dresses/:id` - Ko'ylak o'chirish (protected)

### Gallery
- `GET /api/gallery` - Barcha rasmlar
- `POST /api/gallery` - Rasm yuklash (protected)
- `DELETE /api/gallery/:id` - Rasm o'chirish (protected)

### Contact
- `POST /api/contact` - Aloqa formasi yuborish
- `GET /api/contact` - Xabarlar ro'yxati (protected)

## 🛠 Texnologiyalar

**Frontend:**
- HTML5
- CSS3
- Bootstrap 5
- JavaScript (Vanilla)

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (autentifikatsiya)
- Multer (fayl yuklash)
- bcryptjs (parol hash)

## 📱 Sahifalar

**Client:**
1. Bosh sahifa (index.html)
2. Biz haqimizda (about.html)
3. Xizmatlar (services.html)
4. Kelin ko'ylaklari (wedding-dresses.html)
5. Galereya (gallery.html)
6. Aloqa (contact.html)

**Admin:**
1. Login (login.html)
2. Dashboard (dashboard.html)
3. Xizmatlar (services.html)
4. Kelin ko'ylaklari (wedding-dresses.html)
5. Galereya (gallery.html)

## 📝 Litsenziya

ISC

---

Muallif: Beauty Salon Team
