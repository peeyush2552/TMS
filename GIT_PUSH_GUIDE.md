# Git Push & Deployment Guide

## 🎯 Where to Push Your Changes

---

## **Option 1: Monorepo (Single Repository)** ⭐ RECOMMENDED

### **Step 1: Initialize Git in Root Directory**

```bash
# Navigate to project root
cd "c:\wipro\training\Cap stone project\training-management-system"

# Initialize git (if not already done)
git init

# Check status
git status
```

### **Step 2: Create .gitignore in Root**

Create `training-management-system/.gitignore`:
```
# Dependencies
**/node_modules/
**/dist/
**/build/

# Environment files
**/.env
**/.env.local
**/.env.production
!**/.env.example

# Logs
**/logs/
**/*.log

# OS Files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Angular
**/angular/cache/
**/.angular/

# Vercel
.vercel
**/.vercel/
```

### **Step 3: Add All Changes**

```bash
# Add all files
git add .

# Check what will be committed
git status

# Commit changes
git commit -m "Complete TMS with Vercel deployment configuration"
```

### **Step 4: Create GitHub Repository**

1. Go to https://github.com
2. Click **New Repository**
3. Repository name: `training-management-system`
4. Description: "Training Management System - Full Stack Application"
5. Visibility: **Private** (or Public if you prefer)
6. **Do NOT** initialize with README (we have our own)
7. Click **Create Repository**

### **Step 5: Push to GitHub**

```bash
# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/training-management-system.git

# Verify remote
git remote -v

# Push to main branch
git branch -M main
git push -u origin main
```

### **Step 6: Deploy Backend on Vercel**

```bash
# Navigate to server folder
cd server

# Deploy using Vercel CLI
vercel

# When prompted:
# - Set up and deploy? Yes
# - Scope: Your account
# - Link to existing project? No
# - Project name: tms-backend
# - Directory: ./ (current - server folder)
# - Override settings? No

# Deploy to production
vercel --prod
```

### **Step 7: Deploy Frontend on Vercel**

```bash
# Navigate to client folder
cd ../client

# First, update environment.production.ts with your backend URL
# Edit: src/environments/environment.production.ts
# Replace: https://your-backend-app.vercel.app/api
# With: https://tms-backend.vercel.app/api (your actual backend URL)

# Deploy using Vercel CLI
vercel

# When prompted:
# - Set up and deploy? Yes
# - Scope: Your account
# - Link to existing project? No
# - Project name: tms-frontend
# - Directory: ./ (current - client folder)
# - Override settings? No

# Deploy to production
vercel --prod
```

---

## **Option 2: Separate Repositories** (Alternative)

If you prefer separate repositories for frontend and backend:

### **Backend Repository**

```bash
# Navigate to server folder
cd "c:\wipro\training\Cap stone project\training-management-system\server"

# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Backend API with Vercel configuration"

# Create GitHub repo named: tms-backend

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/tms-backend.git
git branch -M main
git push -u origin main

# Deploy to Vercel
vercel --prod
```

### **Frontend Repository**

```bash
# Navigate to client folder
cd "c:\wipro\training\Cap stone project\training-management-system\client"

# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Angular frontend with Vercel configuration"

# Create GitHub repo named: tms-frontend

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/tms-frontend.git
git branch -M main
git push -u origin main

# Deploy to Vercel
vercel --prod
```

---

## 🔗 Connecting Vercel to GitHub (Automatic Deployments)

### **Method 1: Via Vercel Dashboard** ⭐ RECOMMENDED

1. Go to https://vercel.com/dashboard
2. Click **Add New** → **Project**
3. Click **Import Git Repository**
4. Authorize Vercel to access your GitHub
5. Select your repository
6. Configure:
   - **For Backend:**
     - Root Directory: `server` (if monorepo)
     - Framework Preset: Other
   - **For Frontend:**
     - Root Directory: `client` (if monorepo)
     - Framework Preset: Angular
7. Add environment variables
8. Click **Deploy**

**Benefits:**
- Auto-deploys on every push to main
- Preview deployments for pull requests
- Easy rollback to previous versions

### **Method 2: Via Vercel CLI**

Already done in steps above when you run `vercel --prod`

---

## 📊 Repository URLs

After pushing, your repositories will be at:

### **Option 1 (Monorepo):**
```
Repository: https://github.com/YOUR_USERNAME/training-management-system
Backend Deploy: From /server folder
Frontend Deploy: From /client folder
```

### **Option 2 (Separate Repos):**
```
Backend Repo: https://github.com/YOUR_USERNAME/tms-backend
Frontend Repo: https://github.com/YOUR_USERNAME/tms-frontend
```

---

## 🚀 Deployment URLs

After Vercel deployment, you'll get:

```
Backend:  https://tms-backend.vercel.app
          or
          https://tms-backend-YOUR_USERNAME.vercel.app

Frontend: https://tms-frontend.vercel.app
          or
          https://tms-frontend-YOUR_USERNAME.vercel.app
```

---

## 🔄 Future Updates

### **For Monorepo:**

```bash
# Make changes in client or server

# Commit and push
git add .
git commit -m "Update description"
git push origin main

# If connected to Vercel via GitHub: Auto-deploys
# If using Vercel CLI: Manually deploy
cd server && vercel --prod
cd client && vercel --prod
```

### **For Separate Repos:**

```bash
# Backend updates
cd server
git add .
git commit -m "Update backend"
git push origin main

# Frontend updates
cd client
git add .
git commit -m "Update frontend"
git push origin main
```

---

## ✅ Verification Checklist

After pushing and deploying:

- [ ] Code pushed to GitHub successfully
- [ ] Backend deployed to Vercel
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set in Vercel
- [ ] Backend URL updated in frontend environment
- [ ] CORS configured with frontend URL
- [ ] Login tested on production URLs
- [ ] All features working

---

## 🔒 Security Notes

### **Before Pushing:**

1. **Check .env files are NOT committed:**
   ```bash
   git status
   # Should NOT see .env files listed
   ```

2. **Verify .gitignore is working:**
   ```bash
   # These should be ignored:
   # - server/.env
   # - server/node_modules/
   # - client/node_modules/
   # - client/dist/
   ```

3. **Remove sensitive data:**
   ```bash
   # If you accidentally committed .env:
   git rm --cached server/.env
   git commit -m "Remove .env from tracking"
   git push
   ```

### **After Pushing:**

1. **Set Environment Variables in Vercel Dashboard**
2. **Never commit:**
   - MongoDB connection strings
   - JWT secrets
   - API keys
   - Passwords

---

## 🆘 Troubleshooting

### **Issue: Git not initialized**
```bash
cd "c:\wipro\training\Cap stone project\training-management-system"
git init
```

### **Issue: Remote already exists**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/training-management-system.git
```

### **Issue: Authentication failed**
```bash
# Use GitHub personal access token as password
# Create token at: https://github.com/settings/tokens
```

### **Issue: Large files**
```bash
# If node_modules got added by mistake:
git rm -r --cached node_modules
echo "node_modules/" >> .gitignore
git commit -m "Remove node_modules"
```

---

## 💡 Best Practices

1. **Use Monorepo** (Option 1) for easier management
2. **Connect Vercel to GitHub** for auto-deployments
3. **Use environment variables** for all sensitive data
4. **Test locally** before pushing
5. **Commit often** with meaningful messages
6. **Use branches** for features (main branch for production)
7. **Review .gitignore** before first push

---

## 📝 Quick Command Reference

```bash
# Check current directory
pwd

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "message"

# Add remote
git remote add origin https://github.com/USER/REPO.git

# Push
git push -u origin main

# Check status
git status

# View remotes
git remote -v

# Deploy to Vercel
vercel --prod
```

---

## 🎯 Recommended Workflow

1. ✅ Push to GitHub (Monorepo)
2. ✅ Connect Vercel to GitHub repository
3. ✅ Deploy backend (from /server folder)
4. ✅ Deploy frontend (from /client folder)
5. ✅ Set environment variables in Vercel
6. ✅ Test deployment
7. ✅ Future updates auto-deploy on push

---

**Ready to push? Follow Option 1 above!** 🚀
