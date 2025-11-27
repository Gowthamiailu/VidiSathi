# Herhealth Backend Setup Guide

This guide will help you set up the Node.js and MongoDB backend for the Herhealth application.

## Prerequisites

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one:
   - Local MongoDB installation - [Download](https://www.mongodb.com/try/download/community)
   - MongoDB Atlas (cloud) - [Sign up](https://www.mongodb.com/cloud/atlas) (free tier available)

## Backend Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` and update the following:

```env
PORT=5000
NODE_ENV=development

# MongoDB Connection (choose one)
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/herhealth

# OR MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/herhealth

# JWT Secret (change this to a random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### 3. Set Up MongoDB

#### Option A: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```
3. MongoDB will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use `0.0.0.0/0` for development)
5. Get the connection string and update `MONGODB_URI` in `.env`

### 4. Copy Data Files

Copy the laws and portals data files to the backend:

```bash
# From project root
cp app/src/assets/data/laws.json backend/data/laws.json
cp app/src/assets/data/portals.json backend/data/portals.json
```

**Note:** The backend will also try to load from the frontend location as a fallback, but it's recommended to copy them to `backend/data/`.

### 5. Start the Backend Server

```bash
cd backend

# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`.

You should see:
```
✅ MongoDB connected successfully
🚀 Server is running on port 5000
```

## Frontend Setup

### 1. Configure API URL

Create a `.env` file in the `app` directory (if it doesn't exist):

```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Start the Frontend

```bash
cd app
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy).

## Testing the Backend

### Health Check

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Herhealth Backend API is running"
}
```

### Test Analysis Endpoint

```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Content-Type: application/json" \
  -d '{"text": "My manager makes sexual comments at work"}'
```

### Test User Registration

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Complaints (requires authentication)
- `POST /api/complaints` - Create a complaint
- `GET /api/complaints` - Get all user complaints
- `GET /api/complaints/:id` - Get a single complaint
- `PUT /api/complaints/:id` - Update a complaint
- `DELETE /api/complaints/:id` - Delete a complaint

### Analysis (public)
- `POST /api/analysis` - Analyze complaint text

## Troubleshooting

### MongoDB Connection Issues

1. **Local MongoDB not starting:**
   - Check if MongoDB service is running
   - Verify MongoDB is installed correctly
   - Check MongoDB logs for errors

2. **MongoDB Atlas connection issues:**
   - Verify your IP is whitelisted
   - Check username and password are correct
   - Ensure the connection string is properly formatted

### Backend Not Starting

1. Check if port 5000 is already in use
2. Verify all dependencies are installed (`npm install`)
3. Check `.env` file exists and has correct values
4. Check console for error messages

### Frontend Can't Connect to Backend

1. Verify backend is running on port 5000
2. Check `VITE_API_URL` in frontend `.env` file
3. Check CORS settings in backend `server.js`
4. Check browser console for CORS errors

### Data Files Not Loading

1. Verify `laws.json` and `portals.json` exist in `backend/data/`
2. Check file permissions
3. Check backend console for file loading errors
4. Backend will fallback to frontend location if files don't exist in `backend/data/`

## Next Steps

1. **Add Authentication UI** - Create login/register pages in the frontend
2. **Add Complaint Management** - Create UI for saving and viewing complaints
3. **Add User Profile** - Create user profile page
4. **Deploy Backend** - Deploy to services like Heroku, Railway, or AWS
5. **Deploy Frontend** - Deploy to Vercel, Netlify, or similar
6. **Add Security** - Implement rate limiting, input validation, etc.
7. **Add Tests** - Write unit and integration tests

## Security Notes

- ⚠️ Change `JWT_SECRET` to a random string in production
- ⚠️ Use HTTPS in production
- ⚠️ Implement rate limiting for production
- ⚠️ Add input validation and sanitization
- ⚠️ Use environment variables for sensitive data
- ⚠️ Never commit `.env` files to version control

## Support

If you encounter any issues, check:
1. Backend console logs
2. Frontend browser console
3. MongoDB connection status
4. Network requests in browser DevTools

