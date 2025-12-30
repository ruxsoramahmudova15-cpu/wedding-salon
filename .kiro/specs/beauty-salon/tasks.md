# Implementation Plan

## 1. Project Setup and Configuration

- [ ] 1.1 Initialize project structure and dependencies
  - Create root package.json with all dependencies (express, mongoose, bcryptjs, jsonwebtoken, multer, cors, dotenv)
  - Create client/, admin/, server/ directories
  - Create server subdirectories: models/, routes/, controllers/, middleware/, uploads/, config/
  - Create .env file with MongoDB URI and JWT secret
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 1.2 Set up Express server and MongoDB connection
  - Create server/config/db.js for MongoDB connection
  - Create server/index.js with Express setup, CORS, JSON parser, static file serving
  - _Requirements: 2.1_

## 2. Database Models

- [ ] 2.1 Create Mongoose models
  - Create Service model (name, category, description, price, image, createdAt)
  - Create WeddingDress model (name, description, price, image, createdAt)
  - Create Gallery model (title, image, createdAt)
  - Create Contact model (name, email, phone, message, createdAt)
  - Create Admin model (username, password, createdAt)
  - _Requirements: 8.1, 8.2, 8.3, 8.4_

## 3. Middleware

- [ ] 3.1 Create authentication middleware
  - Create JWT verification middleware
  - Handle token validation and expiry
  - _Requirements: 3.3_

- [ ] 3.2 Create file upload middleware with Multer
  - Configure storage destination (uploads/)
  - Set file filter for jpg, jpeg, png only
  - Set file size limit to 5MB
  - _Requirements: 5.4_

- [ ] 3.3 Write property test for file upload validation
  - **Property 8: File Upload Validation**
  - **Validates: Requirements 5.4**

## 4. Authentication System

- [ ] 4.1 Create auth controller and routes
  - Implement login with bcrypt password comparison
  - Generate JWT token with 24h expiry
  - Handle invalid credentials with 401 response
  - _Requirements: 3.1, 3.2_

- [ ] 4.2 Write property tests for authentication
  - **Property 5: JWT Authentication Validity**
  - **Property 6: Invalid Credentials Rejection**
  - **Property 7: Protected Route Authorization**
  - **Validates: Requirements 3.1, 3.2, 3.3**

## 5. Services API

- [ ] 5.1 Create service controller with CRUD operations
  - Implement getServices (GET all services)
  - Implement createService (POST new service)
  - Implement updateService (PUT update service)
  - Implement deleteService (DELETE service)
  - _Requirements: 2.2, 4.1, 4.2, 4.3_

- [ ] 5.2 Create service routes
  - GET /api/services (public)
  - POST /api/services (protected)
  - PUT /api/services/:id (protected)
  - DELETE /api/services/:id (protected)
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 5.3 Write property test for service CRUD
  - **Property 1: Service CRUD Round-Trip**
  - **Validates: Requirements 2.2, 4.1, 4.2, 4.3**

## 6. Wedding Dresses API

- [ ] 6.1 Create wedding dress controller with CRUD operations
  - Implement getWeddingDresses (GET all dresses)
  - Implement createWeddingDress (POST with image upload)
  - Implement updateWeddingDress (PUT update price/details)
  - Implement deleteWeddingDress (DELETE dress and image file)
  - _Requirements: 2.3, 5.1, 5.2, 5.3_

- [ ] 6.2 Create wedding dress routes
  - GET /api/wedding-dresses (public)
  - POST /api/wedding-dresses (protected, with upload)
  - PUT /api/wedding-dresses/:id (protected)
  - DELETE /api/wedding-dresses/:id (protected)
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 6.3 Write property test for wedding dress CRUD
  - **Property 2: Wedding Dress CRUD Round-Trip**
  - **Validates: Requirements 2.3, 5.1, 5.2, 5.3**

## 7. Gallery API

- [ ] 7.1 Create gallery controller with CRUD operations
  - Implement getGallery (GET all images)
  - Implement uploadGalleryImage (POST with image upload)
  - Implement deleteGalleryImage (DELETE image and file)
  - _Requirements: 2.4, 6.1, 6.2_

- [ ] 7.2 Create gallery routes
  - GET /api/gallery (public)
  - POST /api/gallery (protected, with upload)
  - DELETE /api/gallery/:id (protected)
  - _Requirements: 6.1, 6.2_

- [ ] 7.3 Write property test for gallery CRUD
  - **Property 3: Gallery CRUD Round-Trip**
  - **Validates: Requirements 2.4, 6.1, 6.2**

## 8. Contact API

- [ ] 8.1 Create contact controller
  - Implement submitContact (POST contact form)
  - Implement getContacts (GET all contacts for admin)
  - _Requirements: 2.5_

- [ ] 8.2 Create contact routes
  - POST /api/contact (public)
  - GET /api/contact (protected)
  - _Requirements: 2.5_

- [ ] 8.3 Write property test for contact submission
  - **Property 4: Contact Submission Persistence**
  - **Validates: Requirements 2.5**

- [ ] 9. Checkpoint - Backend API Complete
  - Ensure all tests pass, ask the user if questions arise.

## 10. Client Frontend

- [ ] 10.1 Create client base structure and styles
  - Create client/css/style.css with responsive styles
  - Create client/js/main.js with API fetch functions
  - _Requirements: 1.1_

- [ ] 10.2 Create Home page (index.html)
  - Hero section with salon branding
  - Features/services overview
  - Navigation menu
  - Footer with contact info
  - _Requirements: 1.1_

- [ ] 10.3 Create About page (about.html)
  - Salon history and information
  - Team section
  - Mission/vision
  - _Requirements: 1.2_

- [ ] 10.4 Create Services page (services.html)
  - Fetch services from API
  - Display by category (hair, makeup, nails)
  - Show prices
  - _Requirements: 1.3_

- [ ] 10.5 Create Wedding Dresses page (wedding-dresses.html)
  - Fetch dresses from API
  - Display images in grid
  - Show prices
  - _Requirements: 1.4_

- [ ] 10.6 Create Gallery page (gallery.html)
  - Fetch images from API
  - Responsive image grid
  - Lightbox for image viewing
  - _Requirements: 1.5_

- [ ] 10.7 Create Contact page (contact.html)
  - Contact form (name, email, phone, message)
  - Submit to API
  - Salon location and contact info
  - _Requirements: 1.6_

## 11. Admin Panel

- [ ] 11.1 Create admin base structure and styles
  - Create admin/css/admin.css
  - Create admin/js/admin.js with auth and API functions
  - _Requirements: 3.1, 3.4_

- [ ] 11.2 Create Admin Login page (login.html)
  - Login form (username, password)
  - JWT token storage in localStorage
  - Redirect to dashboard on success
  - _Requirements: 3.1, 3.2_

- [ ] 11.3 Create Admin Dashboard (dashboard.html)
  - Navigation sidebar
  - Overview statistics
  - Quick links to management pages
  - Logout functionality
  - _Requirements: 3.4_

- [ ] 11.4 Create Admin Services page (services.html)
  - List all services with edit/delete buttons
  - Add new service form
  - Edit service modal
  - Category filter
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 11.5 Create Admin Wedding Dresses page (wedding-dresses.html)
  - List all dresses with edit/delete buttons
  - Add new dress form with image upload
  - Edit dress modal
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 11.6 Create Admin Gallery page (gallery.html)
  - Display all gallery images
  - Upload new image form
  - Delete image functionality
  - _Requirements: 6.1, 6.2_

## 12. Database Seeding and Documentation

- [ ] 12.1 Create database seed script
  - Create server/seed.js with sample data
  - Add default admin user (admin/admin123)
  - Add sample services, dresses, gallery images
  - _Requirements: 8.1, 8.2, 8.3_

- [ ] 12.2 Create README with setup instructions
  - Installation steps (npm install)
  - Environment configuration
  - Running the application (npm run dev)
  - API documentation
  - _Requirements: 7.3_

- [ ] 13. Final Checkpoint - All Features Complete
  - Ensure all tests pass, ask the user if questions arise.
