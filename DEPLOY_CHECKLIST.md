# 🚀 Deployment Checklist - Step by Step

## ✅ Pre-Deployment Checklist

- [x] MongoDB Atlas cluster created
- [x] MongoDB connection string obtained
- [x] Backend code ready
- [x] Frontend code ready
- [x] Git repository created (optional but recommended)

---

## 📦 Step 1: Deploy Backend

### **1.1 Prepare Backend Environment**

Your `server/.env` should have:
```env
PORT=5000
MONGO_URI=mongodb+srv://peeyush2552_db_user:NfVTyoqpxBmF47NN@cluster0.wlzaixi.mongodb.net/?appName=Cluster0
JWT_SECRET=mysecretkey
FRONTEND_URL=http://localhost:4200
```

### **1.2 Deploy Backend**

```bash
cd server
vercel --prod
```

### **1.3 Copy Backend URL**

Example: `https://tms-backend-abc123.vercel.app`

**✅ Save this URL - you'll need it!**

### **1.4 Set Environment Variables in Vercel Dashboard**

1. Go to https://vercel.com/dashboard
2. Select **backend** project
3. **Settings** → **Environment Variables**
4. Add these (for **Production** environment):

```
MONGO_URI = mongodb+srv://peeyush2552_db_user:NfVTyoqpxBmF47NN@cluster0.wlzaixi.mongodb.net/?appName=Cluster0
JWT_SECRET = mysecretkey
FRONTEND_URL = http://localhost:4200
NODE_ENV = production
```

5. **Save**

---

## 🎨 Step 2: Deploy Frontend

### **2.1 Update Frontend Environment**

Edit: `client/src/environments/environment.production.ts`

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tms-backend-abc123.vercel.app/api',  // ← YOUR BACKEND URL HERE!
};
```

**⚠️ Don't forget `/api` at the end!**

### **2.2 Deploy Frontend**

```bash
cd client
vercel --prod
```

### **2.3 Copy Frontend URL**

Example: `https://tms-frontend-xyz789.vercel.app`

**✅ Save this URL - you'll need it for CORS!**

---

## 🔄 Step 3: Update Backend CORS

### **3.1 Update FRONTEND_URL in Vercel**

1. Go to https://vercel.com/dashboard
2. Select **backend** project
3. **Settings** → **Environment Variables**
4. **Edit** `FRONTEND_URL`
5. Change to: `https://tms-frontend-xyz789.vercel.app` (your actual frontend URL)
6. **Save**

### **3.2 Redeploy Backend**

```bash
cd server
vercel --prod
```

**OR** from Vercel Dashboard:
- **Deployments** → Latest → **"..." menu** → **Redeploy**

---

## ✅ Step 4: Verify Everything Works

### **4.1 Test Frontend**

Visit: `https://tms-frontend-xyz789.vercel.app`

Should see: Login page

### **4.2 Open Browser Console (F12)**

Check for:
- ✅ No errors
- ✅ API URL shows your backend
- ❌ NO CORS errors

### **4.3 Test Login**

Credentials:
- Email: `peeyush1@gmail.com`
- Password: `peeyush1`

**If login works → ✅ SUCCESS!**

### **4.4 Check Network Tab**

1. Open DevTools (F12)
2. Go to **Network** tab
3. Try to login
4. Check API calls
5. Verify they go to: `https://tms-backend-abc123.vercel.app/api/...`
6. Check response status: Should be **200 OK**

---

## 🚨 Troubleshooting

### **Problem: CORS Error**

```
Access to fetch has been blocked by CORS policy
```

**Solution:**
1. Check backend `FRONTEND_URL` in Vercel Dashboard
2. Make sure it matches your frontend URL exactly
3. Redeploy backend

### **Problem: 404 Not Found**

**Solution:**
1. Check frontend `apiUrl` in `environment.production.ts`
2. Make sure backend URL is correct
3. Make sure it ends with `/api`

### **Problem: Can't Connect to MongoDB**

**Solution:**
1. Check MongoDB Atlas → Network Access
2. Make sure `0.0.0.0/0` is in whitelist (allows all IPs)
3. Check `MONGO_URI` in Vercel environment variables

### **Problem: Invalid JWT**

**Solution:**
1. Check `JWT_SECRET` in Vercel environment variables
2. Make sure it matches your local .env
3. Clear browser localStorage and try again

---

## 📊 Final URLs Summary

After deployment, you'll have:

```
Backend:  https://tms-backend-abc123.vercel.app
Frontend: https://tms-frontend-xyz789.vercel.app
Database: MongoDB Atlas (cloud)

Admin Login:
Email: peeyush1@gmail.com
Password: peeyush1
```

---

## 🎯 Environment Variables Reference

### **Backend (Vercel Dashboard)**

```
Variable Name     | Value
------------------|----------------------------------------------
MONGO_URI         | mongodb+srv://peeyush2552_db_user:NfVTyoqpxBmF47NN@cluster0.wlzaixi.mongodb.net/?appName=Cluster0
JWT_SECRET        | mysecretkey
FRONTEND_URL      | https://tms-frontend-xyz789.vercel.app
NODE_ENV          | production
```

### **Frontend (In Code)**

```typescript
// client/src/environments/environment.production.ts
{
  production: true,
  apiUrl: 'https://tms-backend-abc123.vercel.app/api'
}
```

---

## ✅ Deployment Complete Checklist

- [ ] Backend deployed to Vercel
- [ ] Backend URL copied
- [ ] Backend environment variables set in Vercel
- [ ] Frontend environment updated with backend URL
- [ ] Frontend deployed to Vercel
- [ ] Frontend URL copied
- [ ] Backend FRONTEND_URL updated with frontend URL
- [ ] Backend redeployed
- [ ] Login tested successfully
- [ ] No CORS errors in console
- [ ] All features working

---

## 🎉 Success!

If all checks pass, your Training Management System is now live! 🚀

**Share your URLs:**
- Frontend: `https://tms-frontend-xyz789.vercel.app`
- Backend: `https://tms-backend-abc123.vercel.app`

---

**Last Updated:** June 20, 2026  
**Status:** ✅ READY TO DEPLOY
