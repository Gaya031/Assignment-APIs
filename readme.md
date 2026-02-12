📌 Task Manager API

A scalable REST API with JWT authentication, role-based access control, and task management.
Includes a minimal React frontend to test and demonstrate protected APIs.

This project is designed with production-style structure, security best practices, and future scalability in mind.

🚀 Tech Stack
Backend

Node.js

Express.js

PostgreSQL

JWT Authentication

bcrypt (password hashing)

Zod (input validation)

Swagger (API documentation)

Frontend

React.js

Fetch API

React Router

✨ Features

User registration and login

Secure password hashing using bcrypt

JWT-based authentication

Role-based access control (User, Admin)

CRUD operations on tasks

Ownership-based authorization

Centralized error handling

Input validation

API versioning (/api/v1)

Auto database initialization

Swagger API documentation

Basic frontend dashboard

📁 Project Structure
backend/
 ├─ src/
 │   ├─ app.js
 │   ├─ server.js
 │   ├─ config/
 │   │   ├─ db.js
 │   │   └─ initDb.js
 │   ├─ modules/
 │   │   ├─ auth/
 │   │   └─ tasks/
 │   ├─ middlewares/
 │   └─ docs/
 └─ README.md

⚙️ Setup Instructions
1️⃣ Backend Setup
cd backend
npm install
npm run dev


Create a .env file:

PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/task_db
JWT_SECRET=your_secret_key


The database tables are automatically created when the server starts.

2️⃣ Frontend Setup
cd frontend
npm install
npm start


Frontend runs on http://localhost:3000
Backend runs on http://localhost:5000

🔐 Authentication Flow

User registers using /auth/register

User logs in using /auth/login

Server returns a JWT token

Token is sent in Authorization header:

Authorization: Bearer <token>


Protected routes verify JWT and role

👤 Roles & Permissions
User

Create tasks

View own tasks

Update own tasks

Delete own tasks

Admin

All user permissions

Delete any task

Promote users to admin

🧪 API Documentation

Swagger UI available at:

http://localhost:5000/api-docs


Includes:

Auth APIs

Task CRUD APIs

JWT authentication support

🗃️ Database Design
Users Table

id (UUID)

name

email (unique)

password (hashed)

role

created_at

Tasks Table

id (UUID)

title

description

user_id (FK → users)

created_at

🛡️ Security Practices

Passwords hashed with bcrypt

JWT token expiration

Role-based access control

Ownership checks on resources

Input validation using Zod

No sensitive data returned in responses

📈 Scalability & Future Improvements

This project is designed to scale with minimal changes.

Backend Scalability

Split authentication and task services into microservices

Add Redis for caching frequently accessed data

Use database indexing for faster queries

Implement rate limiting to prevent abuse

Deployment & Infrastructure

Dockerize backend and frontend

Use NGINX as a reverse proxy

Horizontal scaling using load balancers

Deploy on cloud platforms (AWS, GCP, Azure)

Security Enhancements

Refresh token implementation

HTTP-only cookies for JWT

Request logging and monitoring

Role-based audit logs