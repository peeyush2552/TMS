# Quick Deployment Commands

## 🚀 Fast Track Deployment

### **Prerequisites**
```bash
# Install Vercel CLI globally
npm install -g vercel
```

---

## 📦 Backend Deployment

### **1. Navigate to Backend**
```bash
cd server
```

### **2. Login to Vercel**
```bash
vercel login
```

### **3. Deploy Backend**
```bash
vercel

# Follow prompts:
# Set up and deploy? Yes
# Which scope? Your account
# Link to existing project? No
# Project name? tms-backend
# Directory? ./
# Override settings? No
```

### **4. Add Environment Variables**
```bash
vercel env add MONGO_URI
# Paste your MongoDB connection string

vercel env add JWT_SECRET
# Paste your JWT secret

vercel env add FRONTEND_URL
# Enter: http://localhost:4200 (will update later)

vercel env add NODE_ENV
# Enter: production
```

### **5. Deploy to Production**
```bash
vercel --prod
```

### **6. Get Backend URL**
```bash
vercel ls
# Copy the production URL
```

---

## 🎨 Frontend Deployment

### **1. Update Environment**
Edit `client/src/environments/environment.production.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://YOUR_BACKEND_URL/api', // Replace with your backend URL
};
```

### **2. Navigate to Frontend**
```bash
cd ../client
```

### **3. Build Production**
```bash
npm run build -- --configuration=production
```

### **4. Deploy Frontend**
```bash
vercel

# Follow prompts:
# Set up and deploy? Yes
# Which scope? Your account
# Link to existing project? No
# Project name? tms-frontend
# Directory? ./
# Override settings? No
```

### **5. Deploy to Production**
```bash
vercel --prod
```

### **6. Get Frontend URL**
```bash
vercel ls
# Copy the production URL
```

---

## 🔄 Update Backend CORS

### **1. Update Backend Environment**
```bash
cd ../server
vercel env add FRONTEND_URL production
# Enter your frontend URL: https://YOUR_FRONTEND_URL
```

### **2. Redeploy Backend**
```bash
vercel --prod
```

---

## ✅ Verify

1. Visit Frontend URL: `https://your-frontend-url.vercel.app`
2. Login with: `peeyush1@gmail.com` / `peeyush1`
3. Check browser console for errors

---

## 🔧 Update Commands

### **Update Backend**
```bash
cd server
git add .
git commit -m "Update backend"
git push
# Or manually: vercel --prod
```

### **Update Frontend**
```bash
cd client
git add .
git commit -m "Update frontend"
git push
# Or manually: vercel --prod
```

---

## 📱 View Logs

### **Backend Logs**
```bash
cd server
vercel logs
```

### **Frontend Logs**
```bash
cd client
vercel logs
```

---

## 🗑️ Remove Deployment

### **Remove Backend**
```bash
cd server
vercel remove tms-backend
```

### **Remove Frontend**
```bash
cd client
vercel remove tms-frontend
```

---

## 💡 Pro Tips

1. **Always test locally before deploying:**
   ```bash
   # Backend
   cd server && npm start
   
   # Frontend
   cd client && ng serve
   ```

2. **Check build before deploying:**
   ```bash
   cd client && ng build --configuration production
   ```

3. **Monitor deployments:**
   - Visit: https://vercel.com/dashboard

4. **Use environment-specific URLs:**
   - Development: `http://localhost:4200`
   - Production: `https://your-app.vercel.app`

---

## 🎯 One-Command Deploy (After Initial Setup)

### **Backend**
```bash
cd server && vercel --prod
```

### **Frontend**
```bash
cd client && vercel --prod
```

---

**Happy Deploying! 🚀**
