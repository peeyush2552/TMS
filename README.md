# Training Management System (TMS)

## 🎓 Complete Full-Stack Training Management Application

A comprehensive enterprise-level Training Management System built with Angular and Node.js, designed for managing corporate training programs, employee enrollments, and manager approvals.

---

## 📋 Project Overview

**Training Management System (TMS)** is a full-featured web application that allows organizations to:
- Manage training courses and schedules
- Create and manage training batches
- Handle employee enrollment requests
- Enable manager approvals for trainings
- Generate comprehensive reports
- Track training history

---

## 🏗️ Technology Stack

### **Frontend**
- **Framework:** Angular 21 (Standalone Components)
- **Language:** TypeScript
- **Styling:** CSS3 (Purple Soft Theme - Design 3)
- **Libraries:** 
  - Angular Router
  - Angular Forms
  - Angular HTTP Client
  - RxJS
  - Angular Calendar
  - Date-fns

### **Backend**
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Security:** CORS enabled

### **Deployment**
- **Platform:** Vercel (Serverless)
- **Database Hosting:** MongoDB Atlas
- **CI/CD:** GitHub Actions (via Vercel)

---

## ✨ Features

### **Admin Module** ✅
- Complete user management (Create, Read, Update, Deactivate)
- Course management with categories
- Training schedule/calendar management
- Batch management with capacity tracking
- Comprehensive reporting system
- Visual analytics dashboard

### **Manager Module** ✅
- View assigned team members
- Approve/reject training enrollment requests
- Track team training progress
- Generate team training reports
- Dashboard with team statistics

### **Employee Module** ✅
- Browse available training batches
- Request enrollment in trainings
- Track enrollment request status
- View training history
- Personal training dashboard

### **Authentication & Security** ✅
- JWT-based authentication
- Role-based access control (Admin, Manager, Employee)
- Password hashing with bcrypt
- Forgot password / Reset password functionality
- Protected routes and API endpoints
- Token expiration handling

---

## 📊 Project Status

- **Overall Completion:** 98%
- **Authentication:** 100% ✅
- **Admin Module:** 100% ✅
- **Manager Module:** 100% ✅
- **Employee Module:** 100% ✅
- **Enrollment System:** 100% ✅
- **Reports Module:** 100% ✅
- **Deployment Setup:** 100% ✅
- **Documentation:** 100% ✅

---

## 🚀 Quick Start

### **Prerequisites**
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Git

### **Installation**

#### **1. Clone Repository**
```bash
git clone https://github.com/YOUR_USERNAME/training-management-system.git
cd training-management-system
```

#### **2. Setup Backend**
```bash
cd server
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start server
npm start
```

#### **3. Setup Frontend**
```bash
cd ../client
npm install

# Start development server
ng serve
```

#### **4. Access Application**
- Frontend: http://localhost:4200
- Backend: http://localhost:5000

---

## 🔐 Default Credentials

### **Admin Login**
- Email: `peeyush1@gmail.com`
- Password: `peeyush1`

### **Manager/Employee**
- Create users through Admin panel
- Default password: `Welcome@123`

---

## 📁 Project Structure

```
training-management-system/
├── client/                    # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin-dashboard/
│   │   │   ├── admin-reports/
│   │   │   ├── available-batches/
│   │   │   ├── batch-management/
│   │   │   ├── calendar-management/
│   │   │   ├── course-management/
│   │   │   ├── employee-dashboard/
│   │   │   ├── forgot-password/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── layout/
│   │   │   ├── login/
│   │   │   ├── manager-approvals/
│   │   │   ├── manager-dashboard/
│   │   │   ├── manager-reports/
│   │   │   ├── my-requests/
│   │   │   ├── reset-password/
│   │   │   ├── services/
│   │   │   └── training-history/
│   │   └── environments/
│   ├── angular.json
│   ├── vercel.json
│   └── package.json
│
├── server/                    # Node.js Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── vercel.json
│   └── package.json
│
└── Documentation/
    ├── DEPLOYMENT_GUIDE.md
    ├── GIT_PUSH_GUIDE.md
    ├── QUICK_DEPLOY.md
    ├── ENVIRONMENT_SETUP.md
    ├── AUTHENTICATION_SYSTEM.md
    ├── PASSWORD_RESET_FEATURE.md
    └── PROJECT_COMPLETION_SUMMARY.md
```

---

## 🌐 Deployment

### **Deploy to Vercel**

See detailed instructions in:
- `DEPLOYMENT_GUIDE.md` - Complete deployment guide
- `GIT_PUSH_GUIDE.md` - Git and GitHub setup
- `QUICK_DEPLOY.md` - Fast deployment commands
- `PUSH_AND_DEPLOY_SUMMARY.md` - Quick reference

**Quick Deploy:**
```bash
# Backend
cd server
vercel --prod

# Frontend
cd client
vercel --prod
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| `README.md` | This file - Project overview |
| `DEPLOYMENT_GUIDE.md` | Complete deployment walkthrough |
| `GIT_PUSH_GUIDE.md` | Git repository setup and push |
| `QUICK_DEPLOY.md` | Fast deployment commands |
| `ENVIRONMENT_SETUP.md` | Environment configuration |
| `PUSH_AND_DEPLOY_SUMMARY.md` | Quick deployment reference |
| `PROJECT_COMPLETION_SUMMARY.md` | Feature completion status |
| `AUTHENTICATION_SYSTEM.md` | Authentication implementation |
| `PASSWORD_RESET_FEATURE.md` | Password reset documentation |
| `DEPLOYMENT_COMPLETE_SUMMARY.md` | Deployment setup summary |

---

## 🔧 Configuration

### **Backend Environment Variables**
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
FRONTEND_URL=http://localhost:4200
PORT=5000
NODE_ENV=development
```

### **Frontend Environment**
```typescript
// Development
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api',
};

// Production
export const environment = {
  production: true,
  apiUrl: 'https://your-backend.vercel.app/api',
};
```

---

## 🎨 Design System

**Theme:** Design 3 - Purple Soft Theme
- **Primary Color:** `#5a42c8` (Purple)
- **Background:** `#f5f3ff` (Light Purple)
- **Cards:** White with rounded corners
- **Shadows:** Soft, elevated
- **Typography:** Segoe UI
- **Style:** Modern, clean, professional

---

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcrypt (10 salt rounds)
- Role-based access control (RBAC)
- Protected API endpoints with middleware
- CORS configuration
- Token expiration (24 hours)
- Secure password reset with time-limited tokens
- Environment-based configuration
- .env files excluded from version control

---

## 📊 Database Models

1. **User** - Managers and Employees
2. **Course** - Training courses
3. **CourseCalendar** - Training schedules
4. **Batch** - Training batches with capacity
5. **Enrollment** - Employee enrollment requests

---

## 🧪 Testing

### **Run Backend Tests**
```bash
cd server
npm test
```

### **Run Frontend Tests**
```bash
cd client
ng test
```

### **Build Frontend**
```bash
cd client
ng build --configuration=production
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is created for educational purposes.

---

## 👥 Team

- **Developer:** Wipro Training Team
- **Training Institute:** ABC, Inc.
- **Project Type:** Capstone Project

---

## 📞 Support

For issues or questions:
1. Check documentation in `/docs` folder
2. Review `DEPLOYMENT_GUIDE.md` for deployment issues
3. Check `ENVIRONMENT_SETUP.md` for configuration
4. Review `GIT_PUSH_GUIDE.md` for Git issues

---

## 🎯 Future Enhancements

- [ ] Email integration for notifications
- [ ] Advanced reporting with charts
- [ ] Export reports to PDF
- [ ] Training certificates generation
- [ ] Training feedback system
- [ ] Multi-language support
- [ ] Mobile responsive improvements
- [ ] Progressive Web App (PWA)

---

## ⭐ Key Highlights

- ✅ **Complete Full-Stack Application**
- ✅ **98% Project Completion**
- ✅ **Production Ready**
- ✅ **Vercel Deployment Configured**
- ✅ **Comprehensive Documentation**
- ✅ **Modern Tech Stack**
- ✅ **Enterprise-Grade Security**
- ✅ **Clean Code Architecture**
- ✅ **Responsive Design**
- ✅ **Role-Based Access Control**

---

## 📈 Statistics

- **Total Components:** 18+
- **Total Services:** 7
- **Total Routes:** 15+
- **Database Models:** 5
- **API Endpoints:** 30+
- **Lines of Code:** 10,000+
- **Documentation Files:** 10+

---

## 🙏 Acknowledgments

- Angular Team for the amazing framework
- MongoDB for the robust database
- Vercel for seamless deployment
- Open source community

---

**Built with ❤️ for Wipro Training Program**

**Version:** 1.0  
**Last Updated:** June 20, 2026  
**Status:** ✅ Production Ready
