# Environment Configuration Summary

## 📋 Environment Variables Setup

---

## 🔧 Backend Environment Variables

### **Location:** `server/.env`

```env
# MongoDB Connection String
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority

# JWT Secret Key (Use a strong random string)
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters

# Frontend URL (for CORS)
# Development
FRONTEND_URL=http://localhost:4200
# Production
FRONTEND_URL=https://your-frontend-app.vercel.app

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
# Or for production
NODE_ENV=production
```

### **Vercel Environment Variables**
When deploying to Vercel, add these in **Project Settings → Environment Variables**:

| Variable | Value | Environment |
|----------|-------|-------------|
| `MONGO_URI` | Your MongoDB connection string | Production |
| `JWT_SECRET` | Your JWT secret key | Production |
| `FRONTEND_URL` | https://your-frontend.vercel.app | Production |
| `NODE_ENV` | production | Production |

---

## 🎨 Frontend Environment Variables

### **Development:** `client/src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api',
};
```

### **Production:** `client/src/environments/environment.production.ts`
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-app.vercel.app/api',
};
```

---

## 🔒 Security Notes

### **DO NOT commit to Git:**
- ❌ `server/.env`
- ❌ MongoDB connection strings
- ❌ JWT secret keys
- ❌ API keys or passwords

### **DO commit to Git:**
- ✅ `server/.env.example`
- ✅ `client/src/environments/environment.ts` (with localhost)
- ✅ `client/src/environments/environment.production.ts` (with placeholder)

---

## 🧪 Testing Environments

### **Local Development**
```bash
# Backend
cd server
cp .env.example .env
# Edit .env with your local values
npm start

# Frontend
cd client
# Uses environment.ts automatically
ng serve
```

### **Production Testing**
```bash
# Backend
cd server
# Set NODE_ENV=production in .env
npm start

# Frontend
cd client
ng serve --configuration=production
```

---

## 🔄 Environment Switch

### **Frontend Build Commands**
```bash
# Development build
ng build

# Production build
ng build --configuration=production

# Serve production build locally
npx http-server dist/client/browser -p 4200
```

---

## 📊 Environment Variables Check

### **Backend Check**
```javascript
// In server/server.js or any file
console.log('Environment:', process.env.NODE_ENV);
console.log('MongoDB:', process.env.MONGO_URI ? 'Connected' : 'Missing');
console.log('JWT Secret:', process.env.JWT_SECRET ? 'Set' : 'Missing');
console.log('Frontend URL:', process.env.FRONTEND_URL);
```

### **Frontend Check**
```typescript
// In any component
import { environment } from '../environments/environment';
console.log('Environment:', environment);
console.log('API URL:', environment.apiUrl);
console.log('Production:', environment.production);
```

---

## 🚨 Common Issues

### **Issue 1: CORS Error**
**Cause:** Frontend URL not set or incorrect in backend
**Solution:**
```bash
# Check backend .env
FRONTEND_URL=https://your-exact-frontend-url.vercel.app
```

### **Issue 2: API 404 Not Found**
**Cause:** Wrong API URL in frontend environment
**Solution:**
```typescript
// Check environment.production.ts
apiUrl: 'https://your-backend.vercel.app/api'  // Must include /api
```

### **Issue 3: MongoDB Connection Error**
**Cause:** Wrong connection string or IP not whitelisted
**Solution:**
- Check MongoDB Atlas → Network Access
- Add 0.0.0.0/0 for Vercel
- Verify connection string format

### **Issue 4: JWT Token Invalid**
**Cause:** Different JWT secrets in dev/prod
**Solution:**
- Use same JWT_SECRET in all environments
- Or generate new token after environment switch

---

## 📝 Environment Checklist

### **Before Development:**
- [ ] Created `server/.env` from `.env.example`
- [ ] Set MongoDB connection string
- [ ] Set JWT secret key
- [ ] Set frontend URL to localhost:4200
- [ ] Verified backend starts without errors
- [ ] Verified frontend connects to backend

### **Before Production Deployment:**
- [ ] Updated `environment.production.ts` with backend URL
- [ ] Set all Vercel environment variables
- [ ] Tested production build locally
- [ ] Verified CORS configuration
- [ ] Checked MongoDB Atlas IP whitelist
- [ ] Confirmed JWT secret is secure (32+ chars)

---

## 🎯 Quick Reference

### **Local Development URLs**
```
Frontend: http://localhost:4200
Backend:  http://localhost:5000
MongoDB:  localhost:27017 (if local) or MongoDB Atlas
```

### **Production URLs**
```
Frontend: https://tms-frontend.vercel.app
Backend:  https://tms-backend.vercel.app
MongoDB:  MongoDB Atlas cluster
```

### **API Endpoints**
```
Auth:        /api/auth/login
Users:       /api/users
Courses:     /api/courses
Calendars:   /api/calendars
Batches:     /api/batches
Enrollments: /api/enrollments
```

---

## 💡 Best Practices

1. **Use Different Databases**
   - Development: `tms-dev`
   - Production: `tms-prod`

2. **Rotate Secrets Regularly**
   - Change JWT_SECRET every 90 days
   - Update in all environments

3. **Monitor Environment Variables**
   - Check Vercel dashboard regularly
   - Verify values are set correctly

4. **Document Custom Variables**
   - Add to `.env.example`
   - Update this documentation

5. **Test Before Deploy**
   - Always test with production environment locally
   - Run `ng build --configuration=production`
   - Check for any hardcoded URLs

---

## 🔗 Related Files

- `server/.env.example` - Backend environment template
- `server/vercel.json` - Backend deployment config
- `client/vercel.json` - Frontend deployment config
- `client/angular.json` - Environment file replacement config
- `DEPLOYMENT_GUIDE.md` - Full deployment instructions

---

**Last Updated:** June 20, 2026
**Version:** 1.0
