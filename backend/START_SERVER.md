# How to Start the Backend Server

## Quick Start

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Make sure dependencies are installed:**
   ```bash
   npm install
   ```

3. **Create .env file** (if it doesn't exist):
   ```bash
   # Copy the content below into backend/.env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/herhealth
   JWT_SECRET=herhealth-secret-key-change-in-production-12345
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Start the server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # OR Production mode
   npm start
   ```

5. **Verify it's running:**
   - You should see: `🚀 Server is running on port 5000`
   - Test in browser: http://localhost:5000/api/health
   - Or use curl: `curl http://localhost:5000/api/health`

## MongoDB Notes

- If MongoDB is not installed, the server will still start but show a connection error
- The analysis API will work without MongoDB
- User authentication and complaint saving require MongoDB
- To install MongoDB: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

## Troubleshooting

### Port 5000 already in use
- Change PORT in .env to a different number (e.g., 5001)
- Or stop the process using port 5000

### Cannot connect to MongoDB
- Install MongoDB locally, OR
- Use MongoDB Atlas (free cloud option)
- Update MONGODB_URI in .env

### Module not found errors
- Run `npm install` in the backend directory
- Make sure you're in the backend directory when running commands

