# ThinkClicks Website Clone

A complete 1:1 clone of the ThinkClicks business website built with React and a comprehensive administration panel. This project includes both frontend and backend components with modern web technologies.

## 🚀 Features

### Frontend (React)
- **Modern React Application** with TypeScript
- **Responsive Design** using Tailwind CSS
- **Multi-page Website** with routing (Home, About, Services, Contact)
- **Professional UI/UX** with modern design patterns
- **Contact Form** with validation
- **SEO Optimized** structure

### Admin Panel
- **Secure Authentication** with JWT tokens
- **Dashboard Overview** with statistics and analytics
- **User Management** - Create, read, update, delete users
- **Content Management** - Manage pages, blog posts, and services
- **Contact Form Management** - View and respond to inquiries
- **Settings Panel** - Configure site settings and preferences
- **Responsive Admin Interface** that works on all devices

### Backend (Node.js/Express)
- **RESTful API** with Express.js
- **MongoDB Database** with Mongoose ODM
- **JWT Authentication** and authorization
- **Email Integration** for contact forms
- **Rate Limiting** and security middleware
- **Input Validation** and error handling
- **File Upload** support for images

## 🛠 Technology Stack

### Frontend
- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- React Hook Form for form handling
- Lucide React for icons
- Axios for API calls

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email sending
- Helmet for security
- CORS for cross-origin requests

## 📁 Project Structure

```
/workspace/
├── thinkclicks-clone/          # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Header, Footer, Layout components
│   │   │   ├── pages/          # Main website pages
│   │   │   └── admin/          # Admin panel components
│   │   ├── types/              # TypeScript type definitions
│   │   ├── utils/              # Utility functions
│   │   └── hooks/              # Custom React hooks
│   ├── public/                 # Static assets
│   └── package.json
│
├── thinkclicks-backend/        # Backend API server
│   ├── routes/                 # API route handlers
│   ├── models/                 # Database models
│   ├── middleware/             # Custom middleware
│   ├── utils/                  # Utility functions
│   ├── config/                 # Configuration files
│   ├── server.js               # Main server file
│   ├── seeder.js               # Database seeder
│   └── package.json
│
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd workspace
   ```

2. **Set up the Backend**
   ```bash
   cd thinkclicks-backend
   npm install
   
   # Copy and configure environment variables
   cp .env.example .env
   # Edit .env with your configuration
   
   # Seed the database with sample data
   node seeder.js
   
   # Start the backend server
   npm run dev
   ```

3. **Set up the Frontend**
   ```bash
   cd ../thinkclicks-clone
   npm install
   
   # Start the development server
   npm start
   ```

4. **Access the Application**
   - **Main Website**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin/login
   - **Backend API**: http://localhost:5000

### Default Admin Credentials
- **Email**: admin@thinkclicks.biz
- **Password**: admin123

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/thinkclicks

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=noreply@thinkclicks.biz

# Admin Credentials
ADMIN_EMAIL=admin@thinkclicks.biz
ADMIN_PASSWORD=admin123
```

## 📱 Features Overview

### Main Website
- **Homepage**: Hero section, features, testimonials, call-to-action
- **About Page**: Company story, team, values, mission
- **Services Page**: Detailed service offerings with pricing
- **Contact Page**: Contact form, business information, FAQ

### Admin Panel
- **Dashboard**: Overview statistics, recent activity, quick actions
- **Users**: Manage user accounts, roles, and permissions
- **Content**: Create and manage pages, blog posts, services
- **Messages**: View and respond to contact form submissions
- **Settings**: Configure site settings, email, security

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Helmet security headers
- Input validation and sanitization
- Protected admin routes

## 📧 Email Integration

The system includes email functionality for:
- Contact form notifications
- Welcome emails for new users
- Password reset emails
- Admin notifications

Configure your email service in the `.env` file using SMTP settings.

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the production version: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure environment variables for production

### Backend Deployment (Heroku/Railway/DigitalOcean)
1. Set up production environment variables
2. Configure MongoDB Atlas for production database
3. Deploy using your preferred hosting service
4. Run database seeder in production: `node seeder.js`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact: support@thinkclicks.biz

## 🎯 Future Enhancements

- [ ] Blog functionality with rich text editor
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Payment integration
- [ ] Advanced SEO tools
- [ ] Social media integration
- [ ] Email marketing automation
- [ ] Advanced user roles and permissions

---

**Built with ❤️ using React, Node.js, and MongoDB**