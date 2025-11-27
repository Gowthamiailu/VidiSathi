# How to Run the Herhealth Application

## 🚀 Quick Start Guide

You need to run **TWO** things:
1. **Backend Server** (Node.js API)
2. **Frontend App** (React)

---

## Step 1: Start the Backend Server

### Option A: Using PowerShell Script (Easiest)

1. Open PowerShell in the **backend** folder
2. Run:
   ```powershell
   .\start-server.ps1
   ```

### Option B: Manual Start

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd backend
   ```
3. Start the server:
   ```bash
   npm start
   ```
   
   Or for development (auto-reload on changes):
   ```bash
   npm run dev
   ```

### ✅ You should see:
```
🚀 Server is running on port 5000
📍 Health check: http://localhost:5000/api/health
📍 API base URL: http://localhost:5000/api
✅ MongoDB connected successfully (or a warning if MongoDB isn't installed)
```

**Keep this terminal window open!** The server needs to keep running.

---

## Step 2: Start the Frontend App

1. Open a **NEW** terminal/command prompt window
2. Navigate to the app folder:
   ```bash
   cd app
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

### ✅ You should see:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## Step 3: Open in Browser

1. Open your web browser
2. Go to: **http://localhost:5173**
3. You should see the Herhealth application!

---

## 📋 Complete Step-by-Step (First Time Setup)

### If you haven't installed dependencies yet:

**Backend:**
```bash
cd backend
npm install
npm start
```

**Frontend:**
```bash
cd app
npm install
npm run dev
```

---

## 🧪 Testing the Application

1. **Home Page**: You should see the landing page
2. **Chat Page**: 
   - Click "Start Complaint" or go to `/chat`
   - Type a complaint like: "My manager makes sexual comments at work"
   - Click "Analyze"
   - You should see legal analysis results!

3. **Laws Page**: Browse all the legal sections

---

## 🛑 How to Stop

### Stop Backend:
- In the backend terminal, press `Ctrl + C`

### Stop Frontend:
- In the frontend terminal, press `Ctrl + C`

### If port is already in use:
```powershell
# In backend folder
.\stop-server.ps1
```

Or manually:
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /F /PID <PID>
```

---

## 🔍 Troubleshooting

### Backend won't start:
- ✅ Make sure you're in the `backend` folder
- ✅ Run `npm install` first
- ✅ Check if port 5000 is free
- ✅ Check if `.env` file exists in backend folder

### Frontend won't start:
- ✅ Make sure you're in the `app` folder
- ✅ Run `npm install` first
- ✅ Check if port 5173 is free (or use the port shown in terminal)

### Frontend can't connect to backend:
- ✅ Make sure backend is running (check http://localhost:5000/api/health)
- ✅ Check browser console for errors
- ✅ Verify `VITE_API_URL` in frontend `.env` file (if exists)

### MongoDB connection warning:
- ⚠️ This is **OK** if you don't have MongoDB installed
- ✅ Analysis API works without MongoDB
- ✅ Only user features (login, save complaints) need MongoDB

---

## 📝 Summary

**Two terminals needed:**

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd app
npm run dev
```

**Then open:** http://localhost:5173 in your browser

---

## 🎯 What You Should See

1. **Backend running** on http://localhost:5000
2. **Frontend running** on http://localhost:5173
3. **Application working** - you can analyze complaints!

That's it! 🎉

