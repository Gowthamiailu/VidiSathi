# Where Am I? - Quick Reference

## 🔍 Check Your Current Location

In PowerShell, run:
```powershell
Get-Location
# or
pwd
```

## 📍 Common Scenarios

### ✅ You're in `Herhealth\app` (Frontend folder)
**You're in the RIGHT place!** Just run:
```powershell
npm run dev
```

### ✅ You're in `Herhealth\backend` (Backend folder)
**You're in the RIGHT place!** Just run:
```powershell
npm start
```

### ❌ You're in `Herhealth\app` and trying to `cd app`
**You're already there!** Don't run `cd app` again. Just run:
```powershell
npm run dev
```

### ❌ You're in `Herhealth\app` and trying to `cd backend`
**Wrong!** Go back first:
```powershell
cd ..          # Go to project root
cd backend     # Now go to backend
```

## 🎯 Quick Navigation Guide

### From `app` folder:
```powershell
# To go to backend:
cd ..\backend

# To go to project root:
cd ..

# To stay here and start frontend:
npm run dev
```

### From `backend` folder:
```powershell
# To go to app:
cd ..\app

# To go to project root:
cd ..

# To stay here and start backend:
npm start
```

### From project root (`Herhealth`):
```powershell
# To go to backend:
cd backend

# To go to app:
cd app

# To start both (use launcher):
.\RUN.bat
```

## 🚀 What to Do Right Now

Since you're in `Herhealth\app`:

**Option 1: Start the frontend (you're already here!)**
```powershell
npm run dev
```

**Option 2: Go to backend first**
```powershell
cd ..\backend
npm start
```

**Option 3: Use the launcher (from project root)**
```powershell
cd ..
.\RUN.bat
```

## 💡 Pro Tip

**You don't need to navigate if you're already in the right folder!**

- In `app` folder? → Just run `npm run dev`
- In `backend` folder? → Just run `npm start`
- In project root? → Use `RUN.bat` or navigate to the folder you need

