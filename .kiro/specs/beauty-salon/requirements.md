# Requirements Document

## Introduction

Beauty Salon - bu go'zallik saloni uchun to'liq web-loyiha bo'lib, mijozlarga xizmatlar, narxlar, kelin ko'ylaklari va galereya haqida ma'lumot beradi. Loyiha frontend (client), admin panel va backend (server) qismlaridan iborat. Admin panel orqali xizmatlar, narxlar va kelin ko'ylaklarini boshqarish mumkin.

## Glossary

- **Beauty Salon System**: Go'zallik saloni uchun web-ilovaning to'liq tizimi
- **Client**: Foydalanuvchilar uchun frontend qismi
- **Admin Panel**: Administrator uchun boshqaruv paneli
- **Service**: Salon xizmatlari (soch turmagi, make-up, manikyur/pedikyur)
- **Wedding Dress**: Kelin ko'ylagi (rasm va narx bilan)
- **Gallery**: Salon ishlari galereyasi
- **JWT**: JSON Web Token - autentifikatsiya uchun
- **REST API**: Backend API interfeysi
- **Multer**: Node.js uchun fayl yuklash middleware

## Requirements

### Requirement 1: Frontend Client Application

**User Story:** As a salon visitor, I want to browse salon services and prices, so that I can choose appropriate services for my needs.

#### Acceptance Criteria

1. WHEN a user visits the home page THEN the Beauty Salon System SHALL display a welcoming landing page with salon overview and navigation menu
2. WHEN a user navigates to the about page THEN the Beauty Salon System SHALL display salon information, history, and team details
3. WHEN a user views the services page THEN the Beauty Salon System SHALL display all service categories (hair styling, make-up, manicure/pedicure) with prices fetched from MongoDB
4. WHEN a user views the wedding dresses page THEN the Beauty Salon System SHALL display dress images and prices fetched from MongoDB
5. WHEN a user visits the gallery page THEN the Beauty Salon System SHALL display salon work images in a responsive grid layout
6. WHEN a user visits the contact page THEN the Beauty Salon System SHALL display salon contact information and a contact form

### Requirement 2: Backend REST API

**User Story:** As a system developer, I want a robust REST API, so that frontend applications can retrieve and manage salon data.

#### Acceptance Criteria

1. WHEN the server starts THEN the Beauty Salon System SHALL connect to MongoDB database and listen on configured port
2. WHEN a GET request is made to /api/services THEN the Beauty Salon System SHALL return all services with categories and prices in JSON format
3. WHEN a GET request is made to /api/wedding-dresses THEN the Beauty Salon System SHALL return all wedding dresses with images and prices in JSON format
4. WHEN a GET request is made to /api/gallery THEN the Beauty Salon System SHALL return all gallery images in JSON format
5. WHEN a POST request is made to /api/contact THEN the Beauty Salon System SHALL save contact form submission to database

### Requirement 3: Admin Authentication

**User Story:** As an administrator, I want secure login functionality, so that only authorized users can access the admin panel.

#### Acceptance Criteria

1. WHEN an admin submits valid credentials to /api/auth/login THEN the Beauty Salon System SHALL return a JWT token valid for 24 hours
2. WHEN an admin provides invalid credentials THEN the Beauty Salon System SHALL return 401 status with error message
3. WHEN an admin accesses protected routes without valid JWT THEN the Beauty Salon System SHALL return 401 unauthorized status
4. WHEN an admin logs out THEN the Beauty Salon System SHALL invalidate the session on client side

### Requirement 4: Service Management

**User Story:** As an administrator, I want to manage salon services, so that I can keep service offerings and prices up to date.

#### Acceptance Criteria

1. WHEN an admin creates a new service with name, category, description, and price THEN the Beauty Salon System SHALL save the service to MongoDB and return the created service
2. WHEN an admin updates an existing service THEN the Beauty Salon System SHALL update the service in MongoDB and return the updated service
3. WHEN an admin deletes a service THEN the Beauty Salon System SHALL remove the service from MongoDB and return success confirmation
4. WHEN an admin views all services THEN the Beauty Salon System SHALL display services grouped by category with edit and delete options

### Requirement 5: Wedding Dress Management

**User Story:** As an administrator, I want to manage wedding dress listings, so that I can showcase available dresses with images and prices.

#### Acceptance Criteria

1. WHEN an admin uploads a wedding dress with image and price THEN the Beauty Salon System SHALL save the image using Multer and store dress data in MongoDB
2. WHEN an admin updates a wedding dress price THEN the Beauty Salon System SHALL update the price in MongoDB
3. WHEN an admin deletes a wedding dress THEN the Beauty Salon System SHALL remove the dress from MongoDB and delete the associated image file
4. WHEN uploading an image THEN the Beauty Salon System SHALL validate file type (jpg, jpeg, png) and limit size to 5MB

### Requirement 6: Gallery Management

**User Story:** As an administrator, I want to manage gallery images, so that I can showcase salon work to potential clients.

#### Acceptance Criteria

1. WHEN an admin uploads a gallery image with title THEN the Beauty Salon System SHALL save the image using Multer and store metadata in MongoDB
2. WHEN an admin deletes a gallery image THEN the Beauty Salon System SHALL remove the image from MongoDB and delete the file from uploads folder

### Requirement 7: Project Structure

**User Story:** As a developer, I want organized project structure, so that the codebase is maintainable and scalable.

#### Acceptance Criteria

1. WHEN the project is set up THEN the Beauty Salon System SHALL have separate directories: client/, admin/, server/
2. WHEN the server is structured THEN the Beauty Salon System SHALL have models/, routes/, controllers/, middleware/, uploads/ directories
3. WHEN dependencies are installed THEN the Beauty Salon System SHALL use package.json with all required dependencies listed

### Requirement 8: Data Persistence

**User Story:** As a system user, I want all data stored in MongoDB, so that information persists across sessions and server restarts.

#### Acceptance Criteria

1. WHEN services are created THEN the Beauty Salon System SHALL store them in MongoDB services collection
2. WHEN wedding dresses are created THEN the Beauty Salon System SHALL store them in MongoDB weddingdresses collection
3. WHEN gallery images are uploaded THEN the Beauty Salon System SHALL store metadata in MongoDB gallery collection
4. WHEN contact forms are submitted THEN the Beauty Salon System SHALL store them in MongoDB contacts collection
