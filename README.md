# 📚 Library Management System

A modern, full-stack library management system built with Spring Boot and React. Manage books, members, and borrowing operations with an intuitive and beautiful user interface.

![Library Management System](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen) ![React](https://img.shields.io/badge/React-18.2.0-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 📖 Book Management
- Add, edit, and delete books
- Upload book cover images
- Track total and available copies
- Search and filter books
- Grid view library display

### 👥 Member Management
- Add, edit, and delete members
- Upload profile pictures
- Track membership status (Active/Inactive)
- Member contact information

### 📋 Borrowing System
- Borrow books with automatic due date (1 week)
- Track borrowed books by member
- Return books with one click
- Overdue detection with visual warnings
- Complete borrowing history

### 🎨 Modern UI/UX
- Beautiful gradient designs
- Smooth animations and transitions
- Responsive layout
- Real-time status updates
- Empty state illustrations
- Color-coded status indicators

## 🛠️ Tech Stack

### Backend
- **Spring Boot 3.2.0** - Java framework
- **Spring Data JPA** - Database operations
- **PostgreSQL** - Database
- **Maven** - Dependency management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

## 📋 Prerequisites

- **Java 17+** ([Download](https://adoptium.net/))
- **Node.js 18+** ([Download](https://nodejs.org/))
- **PostgreSQL 14+** ([Download](https://www.postgresql.org/download/))
- **Maven** (or use included Maven Wrapper)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/Abhijay30/library-management-system.git
cd library-management-system
```

### 2. Database Setup
Create a PostgreSQL database:
```sql
CREATE DATABASE library_db;
```

Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/library_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

### 3. Start Backend
```bash
cd backend
./mvnw spring-boot:run
```
Backend will run on `http://localhost:8080`

### 4. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend will run on `http://localhost:3000`

### 5. Access the Application
Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
library-management-system/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/library/
│   │   │   │   ├── controller/      # REST API endpoints
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── model/           # Entity classes
│   │   │   │   ├── repository/      # Database repositories
│   │   │   │   └── dto/             # Data transfer objects
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── uploads/                 # Uploaded images
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── Books.jsx
│   │   │   ├── Members.jsx
│   │   │   ├── Library.jsx
│   │   │   ├── Borrowed.jsx
│   │   │   └── BookModal.jsx
│   │   ├── services/
│   │   │   └── api.js               # API service layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

## 🔌 API Endpoints

### Books
- `GET /api/books` - Get all books
- `GET /api/books/{id}` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/{id}` - Update book
- `DELETE /api/books/{id}` - Delete book
- `GET /api/books/search?title={title}` - Search books

### Members
- `GET /api/members` - Get all members
- `GET /api/members/{id}` - Get member by ID
- `POST /api/members` - Create new member
- `PUT /api/members/{id}` - Update member
- `DELETE /api/members/{id}` - Delete member

### Borrowings
- `POST /api/borrowings/borrow` - Borrow a book
- `PUT /api/borrowings/{id}/return` - Return a book
- `GET /api/borrowings/book/{bookId}` - Get borrowings by book
- `GET /api/borrowings/active` - Get all active borrowings

### File Upload
- `POST /api/upload/book-cover` - Upload book cover image
- `POST /api/upload/profile-picture` - Upload member profile picture
- `GET /api/images/{subfolder}/{filename}` - Get uploaded image

## 🎯 Key Features Explained

### Borrowing System
- Books are automatically due 1 week after borrowing
- System tracks overdue books with visual warnings
- Cannot delete books/members with borrowing history
- Complete audit trail of all borrowing activities

### Image Upload
- Supports JPG, PNG, GIF, WEBP formats
- Maximum file size: 5MB
- Images stored locally in `backend/uploads/`
- Fallback to default icons if no image

## 🔧 Configuration

### Backend Configuration
Edit `backend/src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/library_db
spring.datasource.username=postgres
spring.datasource.password=password

# Server
server.port=8080

# CORS
spring.web.cors.allowed-origins=http://localhost:3000

# File Upload
spring.servlet.multipart.max-file-size=5MB
spring.servlet.multipart.max-request-size=5MB
```

### Frontend Configuration
Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
./mvnw test
```

### Frontend Tests
```bash
cd frontend
npm test
```


### Library View
Browse all available books in a beautiful grid layout with cover images.

### Book Details Modal
View complete book information, borrowing history, and borrow books directly.

### Borrowed Books
Track all currently borrowed books with due dates and overdue warnings.

### Member Management
Manage library members with profile pictures and contact information.

## 🙏 Acknowledgments

- Spring Boot Documentation
- React Documentation
- Tailwind CSS
- PostgreSQL Community


⭐ If you found this project helpful, please give it a star!
