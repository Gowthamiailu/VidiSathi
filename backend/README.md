# Herhealth Backend API

Backend API for the Herhealth legal aid application built with Node.js, Express, and MongoDB.

## Features

- 🔐 User Authentication (JWT-based)
- 💾 Complaint Management (CRUD operations)
- 🔍 Legal Analysis API
- 🗄️ MongoDB Database
- 🔒 Secure password hashing
- ✅ Input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/herhealth
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000` (or the PORT specified in `.env`).

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth token)

### Complaints

- `POST /api/complaints` - Create a new complaint (requires auth)
- `GET /api/complaints` - Get all user complaints (requires auth)
- `GET /api/complaints/:id` - Get a single complaint (requires auth)
- `PUT /api/complaints/:id` - Update a complaint (requires auth)
- `DELETE /api/complaints/:id` - Delete a complaint (requires auth)

### Analysis

- `POST /api/analysis` - Analyze a complaint text (public endpoint)

### Health Check

- `GET /api/health` - Check API health status

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Example Requests

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Analyze Complaint
```bash
POST /api/analysis
Content-Type: application/json

{
  "text": "My manager makes sexual comments at work"
}
```

### Create Complaint (requires auth token)
```bash
POST /api/complaints
Authorization: Bearer <token>
Content-Type: application/json

{
  "complaintText": "My complaint text here",
  "analysis": { ... },
  "status": "draft"
}
```

## Database Models

### User
- name (String, required)
- email (String, required, unique)
- password (String, required, hashed)
- phone (String, optional)
- createdAt (Date)
- updatedAt (Date)

### Complaint
- userId (ObjectId, reference to User)
- complaintText (String, required)
- analysis (Object)
- status (String: 'draft', 'submitted', 'resolved')
- notes (String, optional)
- createdAt (Date)
- updatedAt (Date)

## Security Notes

- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days (configurable)
- Change JWT_SECRET in production
- Use HTTPS in production
- Implement rate limiting for production
- Validate and sanitize all inputs

## MongoDB Setup

### Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/herhealth`

### MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

## License

ISC

