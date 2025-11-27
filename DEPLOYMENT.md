# Deployment Guide - Herhealth Application

This guide covers deploying both the backend and frontend to production.

## 📋 Prerequisites

- GitHub account (for code hosting)
- MongoDB Atlas account (free tier available) OR your own MongoDB server
- Deployment platform accounts (see options below)

---

## 🗄️ Step 1: Set Up MongoDB Database

### Option A: MongoDB Atlas (Recommended - Free)

1. **Create Account:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free account

2. **Create Cluster:**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create"

3. **Create Database User:**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Address:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add specific IPs
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/herhealth?retryWrites=true&w=majority`

---

## 🚀 Step 2: Deploy Backend

### Option A: Railway (Recommended - Easy & Free)

1. **Sign Up:**
   - Go to [Railway](https://railway.app)
   - Sign up with GitHub

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account
   - Select your repository
   - Choose the `backend` folder as root directory

3. **Set Environment Variables:**
   - Go to "Variables" tab
   - Add these variables:
     ```
     PORT=5000
     NODE_ENV=production
     MONGODB_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_super_secret_random_string_here
     JWT_EXPIRE=7d
     CORS_ORIGIN=https://your-frontend-domain.com
     ```

4. **Deploy:**
   - Railway will automatically detect Node.js
   - It will run `npm install` and `npm start`
   - Wait for deployment to complete
   - Copy the generated URL (e.g., `https://your-app.railway.app`)

### Option B: Render

1. **Sign Up:**
   - Go to [Render](https://render.com)
   - Sign up with GitHub

2. **Create Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Set:
     - **Name:** herhealth-backend
     - **Root Directory:** backend
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`

3. **Set Environment Variables:**
   - Add all variables from Step 2 Option A

4. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment
   - Copy the URL

### Option C: Heroku

1. **Install Heroku CLI:**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create App:**
   ```bash
   cd backend
   heroku create herhealth-backend
   ```

4. **Set Environment Variables:**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set NODE_ENV=production
   heroku config:set CORS_ORIGIN=https://your-frontend-domain.com
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

---

## 🎨 Step 3: Deploy Frontend

### Option A: Vercel (Recommended - Free & Fast)

1. **Sign Up:**
   - Go to [Vercel](https://vercel.com)
   - Sign up with GitHub

2. **Import Project:**
   - Click "Add New Project"
   - Import your GitHub repository
   - Set:
     - **Framework Preset:** Vite
     - **Root Directory:** app
     - **Build Command:** `npm run build`
     - **Output Directory:** dist

3. **Set Environment Variables:**
   - Go to "Settings" → "Environment Variables"
   - Add:
     ```
     VITE_API_URL=https://your-backend-url.railway.app/api
     ```
   - Replace with your actual backend URL

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live at `https://your-app.vercel.app`

### Option B: Netlify

1. **Sign Up:**
   - Go to [Netlify](https://netlify.com)
   - Sign up with GitHub

2. **New Site from Git:**
   - Click "Add new site" → "Import an existing project"
   - Connect GitHub and select repository
   - Set:
     - **Base directory:** app
     - **Build command:** `npm run build`
     - **Publish directory:** dist

3. **Set Environment Variables:**
   - Go to "Site settings" → "Environment variables"
   - Add `VITE_API_URL` with your backend URL

4. **Deploy:**
   - Click "Deploy site"
   - Your app will be live

### Option C: GitHub Pages

1. **Update vite.config.js:**
   ```js
   export default {
     base: '/herhealth/', // Your repo name
     // ... rest of config
   }
   ```

2. **Install gh-pages:**
   ```bash
   cd app
   npm install --save-dev gh-pages
   ```

3. **Add to package.json:**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

---

## 🔧 Step 4: Update CORS Settings

After deploying frontend, update backend CORS:

1. Go to your backend deployment (Railway/Render/Heroku)
2. Update environment variable:
   ```
   CORS_ORIGIN=https://your-frontend-domain.vercel.app
   ```
3. Redeploy backend

---

## ✅ Step 5: Verify Deployment

### Test Backend:
```bash
curl https://your-backend-url.railway.app/api/health
```

Should return:
```json
{"status":"OK","message":"Herhealth Backend API is running"}
```

### Test Frontend:
1. Visit your frontend URL
2. Try to register a new user
3. Try to login
4. Test the chat/analysis feature

---

## 🔐 Security Checklist

- [ ] Changed `JWT_SECRET` to a strong random string
- [ ] MongoDB connection string is secure
- [ ] CORS is configured correctly
- [ ] Environment variables are set (not hardcoded)
- [ ] HTTPS is enabled (automatic on most platforms)
- [ ] MongoDB IP whitelist is configured

---

## 📝 Environment Variables Summary

### Backend (.env):
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/herhealth
JWT_SECRET=your-super-secret-key-min-32-characters
JWT_EXPIRE=7d
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend (.env):
```env
VITE_API_URL=https://your-backend-url.railway.app/api
```

---

## 🆘 Troubleshooting

### Backend won't connect to MongoDB:
- Check MongoDB Atlas IP whitelist
- Verify connection string format
- Check username/password are correct

### Frontend can't connect to backend:
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Check browser console for errors

### Build fails:
- Check Node.js version (should be 14+)
- Verify all dependencies are in package.json
- Check build logs for specific errors

---

## 🎯 Quick Deploy Commands

### Railway (Backend):
1. Connect GitHub repo
2. Set root directory: `backend`
3. Add environment variables
4. Deploy!

### Vercel (Frontend):
1. Connect GitHub repo
2. Set root directory: `app`
3. Add `VITE_API_URL` environment variable
4. Deploy!

---

## 📚 Additional Resources

- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Railway Docs](https://docs.railway.app/)
- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)

---

## 💡 Pro Tips

1. **Use environment variables** - Never commit secrets to Git
2. **Test locally first** - Make sure everything works before deploying
3. **Monitor logs** - Check deployment logs for errors
4. **Set up custom domains** - Most platforms offer free SSL certificates
5. **Enable auto-deploy** - Connect GitHub for automatic deployments on push

Good luck with your deployment! 🚀

