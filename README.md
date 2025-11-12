# EduFlow - Student Assignment Management System 🎓

A modern, full-stack MERN application for managing student assignments with role-based dashboards, secure file submission via email, and comprehensive admin controls.

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Monitor, Student)
- Admin approval workflow for new users
- Secure password hashing with bcrypt

### 📋 Assignment Management
- Create, edit, and delete assignments (Monitor/Admin)
- Real-time deadline tracking
- Assignment details with rich descriptions
- Comprehensive assignment listing

### 📄 File Submission System
- PDF-only file uploads with validation
- Chinese character filename requirement (e.g., 王小明.pdf)
- Email-based submission (no local storage)
- One submission per assignment per student
- Deadline enforcement

### 📊 Role-Based Dashboards
- **Admin Dashboard**: User management, system statistics, approval workflow
- **Monitor Dashboard**: Assignment creation, submission tracking, analytics
- **Student Dashboard**: Assignment viewing, submission tracking, progress monitoring

### 🎨 Modern UI/UX
- Professional landing page with animations
- Responsive design for all devices
- Tailwind CSS with custom components
- Framer Motion animations
- Toast notifications for user feedback

## 🚀 Tech Stack

### Frontend
- **React** + **TypeScript**
- **React Router DOM** for navigation
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** + **Zod** for form validation
- **Axios** for API calls
- **React Toastify** for notifications

### Backend
- **Node.js** + **Express** + **TypeScript**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **Multer** for file handling (memory storage)
- **Nodemailer** for email integration
- **Joi** for validation
- **Helmet** + **CORS** + **Rate limiting** for security

## 📁 Project Structure

```
/
├── src/                    # Frontend React application
│   ├── api/               # API client configuration
│   ├── components/        # Reusable React components
│   ├── context/           # React context providers
│   ├── hooks/             # Custom React hooks
│   └── pages/             # Application pages
├── api/                   # Backend Node.js application
│   └── src/
│       ├── config/        # Database and email configuration
│       ├── controllers/   # Route handlers
│       ├── middleware/    # Authentication, validation, etc.
│       ├── models/        # Mongoose schemas
│       ├── routes/        # Express routes
│       ├── services/      # Business logic services
│       └── utils/         # Utility functions
└── postman_collection.json # Complete API testing collection
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MongoDB database (local or cloud)
- SMTP email service (Mailtrap for development, Gmail for production)

### 1. Clone and Install Dependencies

```bash
# Clone the repository (if from git)
# git clone <repository-url>
# cd student-assignment-management

# Install frontend dependencies
npm install

# Install backend dependencies
cd api
npm install
```

### 2. Environment Configuration

The `api/.env` file is already created. Update it with your settings:

```env
# Database
MONGO_URI=mongodb://localhost:27017/eduflow

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES=24h

# Server
PORT=4000
NODE_ENV=development

# Email Configuration (Development - Mailtrap)
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your-mailtrap-username
SMTP_PASS=your-mailtrap-password
EMAIL_FROM=noreply@eduflow.com
EMAIL_TO=monitor@eduflow.com

# For Production (Gmail example)
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your-email@gmail.com
# SMTP_PASS=your-app-password
```

### 3. Database Setup

Start MongoDB locally or use MongoDB Atlas cloud service.

### 4. Development

```bash
# Terminal 1: Start backend server
cd api
npm run dev

# Terminal 2: Start frontend (in project root)
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:4000

## 👥 User Roles & Permissions

### Admin
- Approve/reject user registrations
- Manage user roles and permissions
- Delete users
- View system-wide statistics
- Access all assignments and submissions

### Monitor
- Create and manage assignments
- View all student submissions
- Receive submission emails
- Access monitor-specific analytics

### Student
- View available assignments
- Submit assignments (PDF with Chinese filename)
- Track submission status
- View personal progress

## 📝 How to Create Users

### 1. Creating the First Admin

Since new users require admin approval, create the first admin manually in MongoDB:

**Method 1: Using MongoDB Compass or CLI**
```javascript
// Connect to MongoDB and run:
use eduflow;

// First, hash a password using Node.js
// node -e "const bcrypt = require('bcrypt'); console.log(bcrypt.hashSync('admin123', 12));"

db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2b$12$LQv3c1yqBwVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj3L6YtQJm/u", // "admin123"
  role: "admin",
  approved: true,
  createdAt: new Date()
});
```

**Method 2: Register and Update Database**
1. Register through the app
2. In MongoDB, find the user and update:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { approved: true, role: "admin" } }
);
```

### 2. Creating Other Users

1. **Students/Monitors**: Register through the application
2. **Admin Approval**: Admin logs in and approves pending users
3. **Role Assignment**: Admin can change user roles as needed

### Sample User Accounts for Testing

```javascript
// Sample admin (create manually in DB)
{
  name: "Admin User",
  email: "admin@example.com",
  password: "admin123", // Will be hashed
  role: "admin",
  approved: true
}

// Sample monitor (register then approve)
{
  name: "Monitor User",
  email: "monitor@example.com", 
  password: "monitor123",
  role: "monitor",
  approved: true // Set by admin
}

// Sample student (register then approve)
{
  name: "Student User",
  email: "student@example.com",
  password: "student123", 
  role: "student",
  approved: true // Set by admin
}
```

## 🧪 API Testing

Import the provided `postman_collection.json` into Postman:

1. Import the collection into Postman
2. Set the `base_url` variable to `http://localhost:4000/api`
3. Use "Login User" to authenticate and automatically set the token
4. Test all endpoints with proper authentication

### Key API Endpoints

- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - User login
- **GET** `/api/assignments` - List assignments
- **POST** `/api/assignments/:id/submit` - Submit assignment
- **GET** `/api/users/pending` - Get pending approvals (Admin)
- **POST** `/api/users/:id/approve` - Approve user (Admin)
- **GET** `/api/stats/admin/overview` - Admin dashboard stats
- **GET** `/api/stats/monitor/overview` - Monitor dashboard stats
- **GET** `/api/stats/student/overview` - Student dashboard stats

## 🚀 Deployment

### Vercel Deployment (Recommended)

The application is optimized for Vercel with included `vercel.json` configuration.

**Frontend + Backend Deployment:**

1. **Prepare for deployment:**
```bash
# Build the application
npm run build
```

2. **Deploy to Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

3. **Configure Environment Variables in Vercel:**
   - Add all environment variables from `api/.env`
   - Set `FRONTEND_URL` to your Vercel domain
   - Set production MongoDB URI
   - Configure real SMTP settings for email

### Manual Deployment

**Frontend (any static hosting):**
```bash
npm run build
# Deploy dist/ folder
```

**Backend (Node.js hosting):**
```bash
cd api
npm run build
# Deploy with dist/ folder and package.json
```

## 🔧 Configuration

### File Upload Requirements
- **Format**: PDF only
- **Filename**: Chinese characters only (e.g., 王小明.pdf)
- **Size Limit**: 10MB
- **Storage**: Memory only (emailed, not stored)

### Email Settings
- **Development**: Use Mailtrap.io for testing
- **Production**: Configure real SMTP (Gmail, SendGrid, etc.)
- **Templates**: HTML email templates with submission details

### Security Features
- Helmet.js for security headers
- Rate limiting (100 requests per 15 minutes)
- CORS configuration
- JWT token expiration
- Password hashing with bcrypt
- Input validation with Joi

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify MongoDB is running
   - Check MONGO_URI in .env file
   - Ensure database name is correct

2. **Email Not Sending**
   - Verify SMTP credentials
   - Check email service configuration
   - Test with Mailtrap first

3. **File Upload Issues**
   - Ensure filename uses Chinese characters
   - Check file size (max 10MB)
   - Verify PDF format

4. **CORS Errors**
   - Update CORS settings in api/src/app.ts
   - Add your domain to allowed origins

5. **Port Already in Use**
   - Kill process: `lsof -ti:4000 | xargs kill -9`
   - Or change PORT in api/.env

6. **Module Not Found Errors**
   - Run `npm install` in both root and api directories
   - Clear node_modules and reinstall if needed

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions, please create an issue in the GitHub repository.

---

**EduFlow** - Empowering education through modern technology 🎓✨