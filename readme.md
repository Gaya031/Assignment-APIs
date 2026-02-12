# Task Manager API

A scalable REST API with JWT authentication, role-based access control, and task management.
Includes a minimal React frontend to test and demonstrate protected APIs.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt
- Zod
- Swagger

### Frontend
- React.js
- React Router
- Fetch API

---

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control (User, Admin)
- CRUD operations on tasks
- Ownership-based authorization
- Centralized error handling
- Input validation
- API versioning (`/api/v1`)
- Auto database initialization
- Swagger API documentation
- Basic frontend dashboard

---

## Project Structure

backend/
├─ src/
│ ├─ app.js
│ ├─ server.js
│ ├─ config/
│ │ ├─ db.js
│ │ └─ initDb.js
│ ├─ modules/
│ │ ├─ auth/
│ │ └─ tasks/
│ ├─ middlewares/
│ └─ docs/
└─ README.md


---

## Setup Instructions

### Backend Setup

- cd backend
- npm install
- npm run dev

## Create a .env file:

PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/task_db
JWT_SECRET=your_secret_key

Database tables are automatically created when the server starts.

## FRONTEND SETUP
- cd frontend
- npm install
- npm start

Frontend runs on http://localhost:3000
Backend runs on http://localhost:5000

--- 


## Authentication Flow
1. Register user
2. Login to receive JWT token
3. Send JWT in request header:

Authorization: Bearer <token>

4. Access protected APIs

---

### Roles and Permissions
## User
- Create tasks
- View own tasks
- Update own tasks
- Delete own tasks

## Admin
- All user permissions
- Delete any task
- Promote users to admin

---

### API Documentation
Swagger UI available at:
http://localhost:5000/api-docs

---

### Database Schema

## Users Table
- id (UUID)
- name
- email (unique)
- password (hashed)
- role
- created_at

## Tasks Table
- id (UUID)
- title
- description
- user_id (FK → users)
- created_at

---

### Security Practices

- Password hashing with bcrypt
- JWT expiration
- Role-based authorization
- Ownership validation
- Input validation using Zod
- No sensitive data exposed

---

### Scalability Notes
- Modular architecture for easy feature expansion
- Can be split into microservices (auth, tasks)
- Redis can be added for caching
- Docker-based containerization
- Load balancing using NGINX
- Horizontal scaling supported
- Refresh token mechanism can be added
Request logging and rate limiting can be introduced

```bash
