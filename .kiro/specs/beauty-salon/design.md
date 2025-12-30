# Design Document

## Overview

Beauty Salon loyihasi uch asosiy qismdan iborat: Client (foydalanuvchi interfeysi), Admin Panel (boshqaruv paneli) va Server (backend API). Loyiha Node.js, Express.js, MongoDB va frontend uchun HTML/CSS/Bootstrap/JavaScript texnologiyalaridan foydalanadi.

## Architecture

```mermaid
graph TB
    subgraph "Frontend"
        C[Client - HTML/CSS/JS/Bootstrap]
        A[Admin Panel - HTML/CSS/JS/Bootstrap]
    end
    
    subgraph "Backend"
        S[Express.js Server]
        MW[Middleware - JWT Auth, Multer]
        R[Routes]
        CT[Controllers]
        M[Models - Mongoose]
    end
    
    subgraph "Database"
        DB[(MongoDB)]
    end
    
    subgraph "Storage"
        UP[Uploads Folder]
    end
    
    C -->|REST API| S
    A -->|REST API + JWT| S
    S --> MW
    MW --> R
    R --> CT
    CT --> M
    M --> DB
    CT --> UP
```

## Components and Interfaces

### 1. Server Components

#### Express Server (server/index.js)
- Port: 5000
- CORS enabled
- JSON body parser
- Static file serving for uploads

#### Routes
| Route | Method | Description | Auth |
|-------|--------|-------------|------|
| /api/auth/login | POST | Admin login | No |
| /api/services | GET | Get all services | No |
| /api/services | POST | Create service | JWT |
| /api/services/:id | PUT | Update service | JWT |
| /api/services/:id | DELETE | Delete service | JWT |
| /api/wedding-dresses | GET | Get all dresses | No |
| /api/wedding-dresses | POST | Create dress | JWT |
| /api/wedding-dresses/:id | PUT | Update dress | JWT |
| /api/wedding-dresses/:id | DELETE | Delete dress | JWT |
| /api/gallery | GET | Get all images | No |
| /api/gallery | POST | Upload image | JWT |
| /api/gallery/:id | DELETE | Delete image | JWT |
| /api/contact | POST | Submit contact | No |

### 2. Client Pages

| Page | File | Description |
|------|------|-------------|
| Home | index.html | Landing page with hero, features |
| About | about.html | Salon information |
| Services | services.html | Service categories with prices |
| Wedding Dresses | wedding-dresses.html | Dress gallery with prices |
| Gallery | gallery.html | Work portfolio |
| Contact | contact.html | Contact form and info |

### 3. Admin Panel Pages

| Page | File | Description |
|------|------|-------------|
| Login | login.html | Admin authentication |
| Dashboard | dashboard.html | Overview and navigation |
| Services | services.html | Service CRUD operations |
| Wedding Dresses | wedding-dresses.html | Dress management |
| Gallery | gallery.html | Gallery management |

## Data Models

### Service Model
```javascript
{
  name: String,           // Xizmat nomi
  category: String,       // Kategoriya: 'hair', 'makeup', 'nails'
  description: String,    // Tavsif
  price: Number,          // Narx (so'm)
  image: String,          // Rasm URL (optional)
  createdAt: Date
}
```

### Wedding Dress Model
```javascript
{
  name: String,           // Ko'ylak nomi
  description: String,    // Tavsif
  price: Number,          // Narx (so'm)
  image: String,          // Rasm fayl nomi
  createdAt: Date
}
```

### Gallery Model
```javascript
{
  title: String,          // Rasm sarlavhasi
  image: String,          // Rasm fayl nomi
  createdAt: Date
}
```

### Contact Model
```javascript
{
  name: String,           // Mijoz ismi
  email: String,          // Email
  phone: String,          // Telefon
  message: String,        // Xabar
  createdAt: Date
}
```

### Admin Model
```javascript
{
  username: String,       // Admin username
  password: String,       // Hashed password (bcrypt)
  createdAt: Date
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Service CRUD Round-Trip
*For any* valid service data (name, category, description, price), creating a service via POST /api/services and then retrieving it via GET /api/services SHALL return the same service data.
**Validates: Requirements 2.2, 4.1, 4.2, 4.3**

### Property 2: Wedding Dress CRUD Round-Trip
*For any* valid wedding dress data (name, description, price, image), creating a dress via POST /api/wedding-dresses and then retrieving it via GET /api/wedding-dresses SHALL return the same dress data.
**Validates: Requirements 2.3, 5.1, 5.2, 5.3**

### Property 3: Gallery CRUD Round-Trip
*For any* valid gallery image data (title, image), uploading via POST /api/gallery and then retrieving via GET /api/gallery SHALL return the same image metadata.
**Validates: Requirements 2.4, 6.1, 6.2**

### Property 4: Contact Submission Persistence
*For any* valid contact form data (name, email, phone, message), submitting via POST /api/contact SHALL persist the data to MongoDB.
**Validates: Requirements 2.5**

### Property 5: JWT Authentication Validity
*For any* valid admin credentials, POST /api/auth/login SHALL return a JWT token that can be decoded and contains valid expiry time (24 hours).
**Validates: Requirements 3.1**

### Property 6: Invalid Credentials Rejection
*For any* invalid credentials (wrong username or password), POST /api/auth/login SHALL return 401 status code.
**Validates: Requirements 3.2**

### Property 7: Protected Route Authorization
*For any* protected route (POST/PUT/DELETE on services, wedding-dresses, gallery), requests without valid JWT SHALL return 401 status code.
**Validates: Requirements 3.3**

### Property 8: File Upload Validation
*For any* file upload, the system SHALL accept only jpg, jpeg, png files under 5MB and reject all others with appropriate error.
**Validates: Requirements 5.4**

## Error Handling

### API Error Responses
| Status Code | Description | Response Format |
|-------------|-------------|-----------------|
| 200 | Success | `{ success: true, data: {...} }` |
| 201 | Created | `{ success: true, data: {...} }` |
| 400 | Bad Request | `{ success: false, message: "Error description" }` |
| 401 | Unauthorized | `{ success: false, message: "Authentication required" }` |
| 404 | Not Found | `{ success: false, message: "Resource not found" }` |
| 500 | Server Error | `{ success: false, message: "Internal server error" }` |

### File Upload Errors
- Invalid file type: "Faqat JPG, JPEG, PNG formatlar qabul qilinadi"
- File too large: "Fayl hajmi 5MB dan oshmasligi kerak"
- No file provided: "Fayl yuklanmadi"

### Authentication Errors
- Invalid credentials: "Login yoki parol noto'g'ri"
- Token expired: "Token muddati tugagan"
- No token: "Token topilmadi"

## Testing Strategy

### Unit Testing
- Jest framework for Node.js testing
- Test each controller function independently
- Test model validations
- Test middleware functions

### Property-Based Testing
- Use fast-check library for property-based testing
- Test CRUD operations with random valid data
- Test authentication with various credential combinations
- Test file upload with various file types and sizes

### Integration Testing
- Supertest for API endpoint testing
- Test complete request-response cycles
- Test database operations
- Test file upload/delete operations

### Test Structure
```
server/
  __tests__/
    services.test.js
    wedding-dresses.test.js
    gallery.test.js
    auth.test.js
    properties.test.js
```

## File Structure

```
beauty-salon/
├── client/
│   ├── index.html
│   ├── about.html
│   ├── services.html
│   ├── wedding-dresses.html
│   ├── gallery.html
│   ├── contact.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
├── admin/
│   ├── login.html
│   ├── dashboard.html
│   ├── services.html
│   ├── wedding-dresses.html
│   ├── gallery.html
│   ├── css/
│   │   └── admin.css
│   └── js/
│       └── admin.js
├── server/
│   ├── index.js
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Service.js
│   │   ├── WeddingDress.js
│   │   ├── Gallery.js
│   │   ├── Contact.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── weddingDresses.js
│   │   ├── gallery.js
│   │   └── contact.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── serviceController.js
│   │   ├── weddingDressController.js
│   │   ├── galleryController.js
│   │   └── contactController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   └── uploads/
├── package.json
└── README.md
```
