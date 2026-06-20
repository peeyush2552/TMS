# CORS Configuration & Deployment Order

## 🔒 Why Frontend URL is Required in Backend

### **The Problem:**
When your frontend (running on one domain) tries to call your backend (running on another domain), browsers **block the request by default** for security reasons. This is called **CORS (Cross-Origin Resource Sharing)**.

### **The Solution:**
Your backend must explicitly **allow** requests from your frontend's domain.

---

## 📍 Current Configuration

### **Backend CORS Setup (server/server.js)**
```javascript
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:4200",
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
```

This means:
- Backend will **only accept** requests from the URL specified in `FRONTEND_URL`
- If `FRONTEND_URL` is not set, it defaults to `http://localhost:4200` (local development)

---

## ⚠️ The Deployment Chicken-and-Egg Problem

You face this situation:
1. Backend needs frontend URL for CORS
2. But frontend URL doesn't exist until you deploy frontend
3. But frontend needs backend URL to work

### **Solution: Deploy in This Order**

```
Step 1: Deploy Backend with localhost CORS
   ↓
Step 2: Deploy Frontend with backend URL
   ↓
Step 3: Update Backend with frontend URL
   ↓
Step 4: Redeploy Backend
```

---

## 🚀 Complete Deployment Workflow

### **STEP 1: Deploy Backend First (with localhost CORS)**

```bash
# 1. Make sure backend .env has localhost CORS (for now)
# server/.env:
FRONTEND_URL=http://localhost:4200

# 2. Deploy backend
cd server
vercel --prod

# 3. Copy backend URL
# Example: https://tms-backend-abc123.vercel.app
```

### **STEP 2: Set Backend Environment Variables in Vercel**

1. Go to: https://vercel.com/dashboard
2. Select your **backend** project
3. Go to: **Settings** → **Environment Variables**
4. Add these variables:

| Name | Value | Environment |
|------|-------|-------------|
| `MONGO_URI` | `mongodb+srv://peeyush2552_db_user:NfVTyoqpxBmF47NN@cluster0.wlzaixi.mongodb.net/?appName=Cluster0` | Production |
| `JWT_SECRET` | `mysecretkey` | Production |
| `FRONTEND_URL` | `http://localhost:4200` | Production (temporary) |
| `NODE_ENV` | `production` | Production |

5. **Save**

### **STEP 3: Deploy Frontend**

```bash
# 1. Update frontend production environment
# Edit: client/src/environments/environment.production.ts

export const environment = {
  production: true,
  apiUrl: 'https://tms-backend-abc123.vercel.app/api',  // Your backend URL
};

# 2. Deploy frontend
cd client
vercel --prod

# 3. Copy frontend URL
# Example: https://tms-frontend-xyz789.vercel.app
```

### **STEP 4: Update Backend CORS with Frontend URL**

1. Go to: https://vercel.com/dashboard
2. Select your **backend** project
3. Go to: **Settings** → **Environment Variables**
4. **Edit** `FRONTEND_URL`:
   - Change from: `http://localhost:4200`
   - Change to: `https://tms-frontend-xyz789.vercel.app` (your actual frontend URL)
5. **Save**

### **STEP 5: Redeploy Backend**

```bash
cd server
vercel --prod

# OR from Vercel Dashboard:
# Go to Deployments → Latest → Click "..." → Redeploy
```

---

## ✅ Verification

### **Test CORS is Working:**

1. Visit your frontend: `https://tms-frontend-xyz789.vercel.app`
2. Open browser DevTools (F12)
3. Go to **Console** tab
4. Try to login
5. Check for errors:

**✅ Working (No CORS Error):**
```
POST https://tms-backend-abc123.vercel.app/api/auth/login
Status: 200 OK
```

**❌ CORS Error:**
```
Access to fetch at 'https://tms-backend-abc123.vercel.app/api/auth/login' 
from origin 'https://tms-frontend-xyz789.vercel.app' has been blocked by CORS policy
```

If you see the CORS error:
- Check backend `FRONTEND_URL` environment variable
- Make sure it matches your frontend URL exactly
- Redeploy backend after changing

---

## 📊 Environment Variables Summary

### **Backend Environment Variables (Vercel Dashboard)**

```
MONGO_URI=mongodb+srv://peeyush2552_db_user:NfVTyoqpxBmF47NN@cluster0.wlzaixi.mongodb.net/?appName=Cluster0
JWT_SECRET=mysecretkey
FRONTEND_URL=https://tms-frontend-xyz789.vercel.app  ← CRITICAL FOR CORS!
NODE_ENV=production
PORT=5000
```

### **Frontend Environment (in code)**

```typescript
// client/src/environments/environment.production.ts
export const environment = {
  production: true,
  apiUrl: 'https://tms-backend-abc123.vercel.app/api',
};
```

---

## 🎯 Quick Checklist

### **Before First Deployment:**
- [x] Backend `.env` has `FRONTEND_URL=http://localhost:4200`
- [x] Backend CORS configured in `server.js`
- [ ] Ready to deploy backend

### **After Backend Deployment:**
- [ ] Backend URL copied
- [ ] Backend environment variables set in Vercel Dashboard
- [ ] `FRONTEND_URL` set to `http://localhost:4200` (temporary)

### **After Frontend Deployment:**
- [ ] Frontend environment updated with backend URL
- [ ] Frontend deployed
- [ ] Frontend URL copied

### **Final Step:**
- [ ] Backend `FRONTEND_URL` updated with real frontend URL
- [ ] Backend redeployed
- [ ] CORS tested and working

---

## 🚨 Common CORS Issues

### **Issue 1: CORS Error After Deployment**

**Error Message:**
```
Access to fetch has been blocked by CORS policy
```

**Solution:**
1. Check backend `FRONTEND_URL` environment variable
2. Make sure it matches frontend URL exactly
3. No trailing slash: ✅ `https://frontend.vercel.app` ❌ `https://frontend.vercel.app/`
4. Redeploy backend

### **Issue 2: Works Locally, Fails on Vercel**

**Cause:** Backend still using `http://localhost:4200` in production

**Solution:**
1. Update backend `FRONTEND_URL` to production frontend URL
2. Redeploy backend

### **Issue 3: Multiple Domains Need Access**

**Solution:** Allow multiple origins:

Edit `server/server.js`:
```javascript
const allowedOrigins = [
  'http://localhost:4200',
  'https://tms-frontend.vercel.app',
  'https://tms-frontend-staging.vercel.app'
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};
```

---

## 💡 Pro Tip: Use Wildcard for Development

For development environments, you can use:

```javascript
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : true,  // Allow all origins in development
  credentials: true,
  optionsSuccessStatus: 200,
};
```

**⚠️ Never use `origin: true` in production!** It's a security risk.

---

## 📝 Summary

**Q: Do you need frontend URL in backend env?**  
**A: YES! ✅** It's required to avoid CORS errors.

**Q: When do you set it?**  
**A:** 
1. Start with `http://localhost:4200` for local development
2. Update to production URL after deploying frontend
3. Redeploy backend with updated URL

**Q: What if you forget?**  
**A:** Your frontend will get CORS errors and won't be able to call the backend API.

---

**Your CORS is now properly configured! Follow the deployment order above.** ✅
