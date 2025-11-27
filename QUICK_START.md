# Quick Start Guide - Herhealth Backend

## ✅ Backend is Now Running!

The backend server is running on **http://localhost:5000**

### Test the Backend

1. **Health Check:**
   Open in browser: http://localhost:5000/api/health
   
   You should see:
   ```json
   {
     "status": "OK",
     "message": "Herhealth Backend API is running"
   }
   ```

2. **Test Analysis API:**
   - Open your frontend app
   - Go to the Chat page
   - Enter a complaint and click "Analyze"
   - It should now use the backend API!

## 🚀 How to Start the Backend (Next Time)

1. **Open a terminal in the backend directory:**
   ```bash
   cd backend
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development (with auto-reload):
   ```bash
   npm run dev
   ```

3. **You should see:**
   ```
   ✅ MongoDB connected successfully (or a warning if MongoDB isn't installed)
   🚀 Server is running on port 5000
   ```

## 📝 Important Notes

### MongoDB
- **MongoDB is optional** for the analysis API to work
- The analysis endpoint works without MongoDB
- User authentication and saving complaints require MongoDB
- If MongoDB isn't installed, you'll see a warning but the server will still run

### Frontend Connection
- The frontend is configured to connect to `http://localhost:5000/api`
- Make sure the backend is running before using the frontend
- The frontend will fallback to client-side analysis if the backend is unavailable

## 🔧 Troubleshooting

### Backend Won't Start

1. **Check if port 5000 is in use:**
   ```bash
   netstat -ano | findstr :5000
   ```
   
2. **Make sure you're in the backend directory:**
   ```bash
   cd backend
   npm start
   ```

3. **Check for errors in the console**

### Frontend Can't Connect

1. **Verify backend is running:**
   - Visit http://localhost:5000/api/health in your browser
   
2. **Check frontend .env file:**
   - Should have: `VITE_API_URL=http://localhost:5000/api`
   
3. **Check browser console for errors**

### MongoDB Connection Issues

- **Not a problem!** The analysis API works without MongoDB
- Only user features (login, save complaints) need MongoDB
- To fix: Install MongoDB or use MongoDB Atlas (cloud)

## 🎯 Next Steps

1. ✅ Backend is running
2. ✅ Frontend can connect to backend
3. ⏭️ Test the analysis feature in the Chat page
4. ⏭️ (Optional) Set up MongoDB for user features
5. ⏭️ (Optional) Add authentication UI

## 📚 More Information

- See `backend/README.md` for API documentation
- See `SETUP.md` for detailed setup instructions
- See `backend/START_SERVER.md` for server startup guide

