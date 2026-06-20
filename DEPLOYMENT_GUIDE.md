# Training Management System - Vercel Deployment Guide

## 🚀 Complete Deployment Guide for Frontend & Backend

---

## 📋 Prerequisites

1. **Vercel Account** - Sign up at https://vercel.com
2. **GitHub Account** - Push your code to GitHub
3. **MongoDB Atlas** - Cloud MongoDB database (free tier available)
4. **Node.js** - Installed locally for testing

---

## 📦 What We've Prepared

### **Files Created:**
1. ✅ `server/vercel.json` - Backend deployment configuration
2. ✅ `client/vercel.json` - Frontend deployment configuration
3. ✅ `server/.env.example` - Environment variables template
4. ✅ `server/.gitignore` - Git ignore for backend
5. ✅ `client/src/environments/environment.ts` - Development environment
6. ✅ `client/src/environments/environment.production.ts` - Production environment

### **Files Updated:**
1. ✅ `server/server.js` - CORS configuration & Vercel export
2. ✅ All frontend services - Using environment variables
3. ✅ `client/angular.json` - Environment file replacements

---

## 🗄️ Step 1: Setup MongoDB Atlas

### **1.1 Create MongoDB Cluster**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up / Login
3. Create a **FREE** cluster
4. Choose cloud provider (AWS recommended)
5. Select region closest to your users
6. Cluster name: `tms-cluster` (or any name)

### **1.2 Configure Database Access**
1. Go to **Database Access** in left sidebar
2. Click **Add New Database User**
3. Username: `tms-admin` (or your choice)
4. Password: Generate secure password (save it!)
5. Database User Privileges: **Read and write to any database**
6. Click **Add User**

### **1.3 Configure Network Access**
1. Go to **Network Access** in left sidebar
2. Click **Add IP Address**
3. Select **Allow Access from Anywhere** (0.0.0.0/0)
   - **Note:** For production, restrict to specific IPs
4. Click **Confirm**

### **1.4 Get Connection String**
1. Go to **Database** → Click **Connect**
2. Choose **Connect your application**
3. Driver: **Node.js**, Version: **5.5 or later**
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Replace `<dbname>` with `tms` (or your database name)

Example:
```
mongodb+srv://tms-admin:<password>@tms-cluster.xxxxx.mongodb.net/tms?retryWrites=true&w=majority
```

---

## 🔧 Step 2: Prepare Backend for Deployment

### **2.1 Update .env file**
Create/Update `server/.env`:
```env
# MongoDB Connection
MONGO_URI=mongodb+srv://tms-admin:YOUR_PASSWORD@tms-cluster.xxxxx.mongodb.net/tms?retryWrites=true&w=majority

# JWT Secret Key (Generate a strong random string)
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production

# Frontend URL (Will update after frontend deployment)
FRONTEND_URL=http://localhost:4200

# Server Port
PORT=5000

# Node Environment
NODE_ENV=production
```

### **2.2 Test Backend Locally**
```bash
cd server
npm install
npm start
```

Verify at: http://localhost:5000

---

## 📤 Step 3: Deploy Backend to Vercel

### **3.1 Push Code to GitHub**
```bash
cd server
git init
git add .
git commit -m "Backend ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/tms-backend.git
git push -u origin main
```

### **3.2 Deploy on Vercel**
1. Go to https://vercel.com/dashboard
2. Click **Add New** → **Project**
3. Import your backend repository
4. **Framework Preset:** Other
5. **Root Directory:** `./` (or specify server folder if in monorepo)
6. Click **Environment Variables**

### **3.3 Add Environment Variables**
Add these environment variables in Vercel:

| Name | Value |
|------|-------|
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Your JWT secret key |
| `FRONTEND_URL` | `https://your-frontend-app.vercel.app` (Update after frontend deployment) |
| `NODE_ENV` | `production` |

7. Click **Deploy**
8. Wait for deployment to complete
9. **Copy your backend URL:** `https://your-backend-app.vercel.app`

### **3.4 Test Backend Deployment**
Visit: `https://your-backend-app.vercel.app`

You should see: "Training Management System API Running"

Test API:
```bash
curl https://your-backend-app.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"peeyush1@gmail.com","password":"peeyush1"}'
```

---

## 🎨 Step 4: Deploy Frontend to Vercel

### **4.1 Update Production Environment**
Edit `client/src/environments/environment.production.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-app.vercel.app/api',
};
```

Replace `your-backend-app.vercel.app` with your actual backend URL from Step 3.3.

### **4.2 Test Production Build Locally**
```bash
cd client
npm install
ng build --configuration production
```

Verify build succeeds without errors.

### **4.3 Push Code to GitHub**
```bash
cd client
git init
git add .
git commit -m "Frontend ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/tms-frontend.git
git push -u origin main
```

### **4.4 Deploy on Vercel**
1. Go to https://vercel.com/dashboard
2. Click **Add New** → **Project**
3. Import your frontend repository
4. **Framework Preset:** Angular
5. **Root Directory:** `./` (or specify client folder if in monorepo)
6. **Build Command:** `npm run build` (default)
7. **Output Directory:** `dist/client/browser` (Vercel should detect this)
8. Click **Deploy**
9. Wait for deployment to complete
10. **Copy your frontend URL:** `https://your-frontend-app.vercel.app`

---

## 🔄 Step 5: Update CORS Configuration

### **5.1 Update Backend Environment Variable**
1. Go to Vercel Dashboard → Your Backend Project
2. Go to **Settings** → **Environment Variables**
3. Find `FRONTEND_URL`
4. Update to: `https://your-frontend-app.vercel.app`
5. Click **Save**

### **5.2 Redeploy Backend**
1. Go to **Deployments** tab
2. Click on the latest deployment
3. Click **⋯** (three dots) → **Redeploy**
4. Wait for redeployment

---

## ✅ Step 6: Verify Deployment

### **6.1 Test Frontend**
Visit: `https://your-frontend-app.vercel.app`

### **6.2 Test Login**
1. Try logging in with admin credentials:
   - Email: `peeyush1@gmail.com`
   - Password: `peeyush1`

2. Should redirect to Admin Dashboard

### **6.3 Test API Calls**
1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Navigate around the application
4. Verify API calls go to your backend URL
5. Check for CORS errors (should be none)

---

## 🐛 Troubleshooting

### **Issue: CORS Error**
**Solution:**
- Verify `FRONTEND_URL` in backend environment variables
- Ensure backend is redeployed after updating `FRONTEND_URL`
- Check browser console for exact error

### **Issue: 500 Internal Server Error**
**Solution:**
- Check Vercel Function Logs (Dashboard → Project → Functions)
- Verify MongoDB connection string
- Ensure environment variables are set correctly

### **Issue: MongoDB Connection Failed**
**Solution:**
- Verify MongoDB Atlas IP whitelist (0.0.0.0/0)
- Check database user credentials
- Test connection string with MongoDB Compass

### **Issue: JWT Token Error**
**Solution:**
- Verify `JWT_SECRET` is set in backend
- Ensure token is being sent with requests
- Check token expiration (24 hours)

### **Issue: Build Failed**
**Solution:**
- Check build logs in Vercel
- Run `ng build --configuration production` locally
- Fix any TypeScript errors
- Check Node.js version compatibility

### **Issue: Routes Not Working (404)**
**Solution:**
- Verify `vercel.json` configuration
- Ensure Angular routing uses `useHash: false`
- Check `vercel.json` route rewrites

---

## 🔒 Security Best Practices

### **1. Environment Variables**
✅ Never commit `.env` files to Git
✅ Use strong JWT secret (32+ characters)
✅ Use secure MongoDB password

### **2. MongoDB Security**
✅ Restrict IP access in production
✅ Use separate database for production
✅ Enable MongoDB auditing

### **3. CORS Configuration**
✅ Specify exact frontend URL (not wildcard)
✅ Review allowed origins regularly

### **4. API Security**
✅ All routes protected with auth middleware
✅ JWT tokens expire in 24 hours
✅ Passwords hashed with bcrypt

---

## 📊 Monitoring & Maintenance

### **Vercel Dashboard**
- Monitor function executions
- Check error logs
- View deployment history
- Analyze performance metrics

### **MongoDB Atlas**
- Monitor database performance
- Check connection metrics
- Review query performance
- Set up alerts

---

## 🔄 Updating Deployment

### **Backend Updates**
```bash
cd server
# Make your changes
git add .
git commit -m "Update description"
git push origin main
# Vercel auto-deploys
```

### **Frontend Updates**
```bash
cd client
# Make your changes
git add .
git commit -m "Update description"
git push origin main
# Vercel auto-deploys
```

### **Manual Redeploy**
1. Go to Vercel Dashboard
2. Select project
3. Go to **Deployments**
4. Click **⋯** → **Redeploy**

---

## 📝 Important URLs

### **After Deployment, Save These:**
```
Frontend URL: https://your-frontend-app.vercel.app
Backend URL: https://your-backend-app.vercel.app
MongoDB Atlas: https://cloud.mongodb.com

Admin Login:
Email: peeyush1@gmail.com
Password: peeyush1
```

---

## 🎯 Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP whitelist configured (0.0.0.0/0)
- [ ] Connection string obtained
- [ ] Backend `.env` configured
- [ ] Backend tested locally
- [ ] Backend pushed to GitHub
- [ ] Backend deployed to Vercel
- [ ] Backend environment variables added
- [ ] Backend URL copied
- [ ] Frontend production environment updated
- [ ] Frontend tested locally (production build)
- [ ] Frontend pushed to GitHub
- [ ] Frontend deployed to Vercel
- [ ] Frontend URL copied
- [ ] Backend `FRONTEND_URL` updated
- [ ] Backend redeployed
- [ ] Login tested
- [ ] API calls verified
- [ ] CORS verified (no errors)

---

## 📞 Support

If you encounter issues:
1. Check Vercel function logs
2. Review MongoDB Atlas metrics
3. Test API endpoints with Postman
4. Check browser console for errors
5. Review this deployment guide

---

## 🎓 Conclusion

Your Training Management System is now deployed and accessible worldwide! 🎉

**Frontend:** https://your-frontend-app.vercel.app
**Backend:** https://your-backend-app.vercel.app

---

**Last Updated:** June 20, 2026
**Version:** 1.0
**Status:** ✅ PRODUCTION READY
