# Quick Commands Reference

## 📍 Important: Know Your Location!

The project structure is:
```
Herhealth/
├── backend/     ← Backend server folder
├── app/         ← Frontend app folder
└── RUN.bat      ← Launcher script (in root)
```

## ✅ Correct Way to Navigate

### If you're in the `app` folder and want to go to `backend`:

```powershell
# Go back to project root first
cd ..

# Then go to backend
cd backend
```

### Or use absolute path:

```powershell
cd "C:\Users\Ailu Gowthami\Music\My project\Herhealth\backend"
```

## 🚀 Quick Start Commands

### From Project Root:

**Start Backend:**
```powershell
cd backend
npm start
```

**Start Frontend (in a NEW terminal):**
```powershell
cd app
npm run dev
```

### Or Just Use the Launcher:

Double-click `RUN.bat` in the project root - it handles everything!

## 🔍 Check Your Current Location

```powershell
# See where you are
Get-Location

# Or
pwd
```

## 📂 Project Structure

```
Herhealth/                    ← PROJECT ROOT (start here)
│
├── backend/                  ← Backend folder
│   ├── server.js
│   ├── package.json
│   └── start-server.ps1
│
├── app/                      ← Frontend folder
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── RUN.bat                   ← Launcher (double-click this!)
└── RUN.ps1                   ← PowerShell launcher
```

## ⚠️ Common Mistakes

### ❌ Wrong:
```powershell
cd app
cd backend    # ERROR! backend is not inside app
```

### ✅ Correct:
```powershell
cd app
cd ..         # Go back to root
cd backend    # Now it works!
```

## 🎯 Recommended Workflow

1. **Open PowerShell in project root**
2. **Option A:** Double-click `RUN.bat`
3. **Option B:** Run commands manually:
   ```powershell
   # Terminal 1
   cd backend
   npm start
   
   # Terminal 2 (new window)
   cd app
   npm run dev
   ```

