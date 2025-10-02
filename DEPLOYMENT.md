# Deployment Guide

This guide covers deploying the ThinkClicks website clone to various hosting platforms.

## 🚀 Quick Start (Development)

```bash
# Install all dependencies
npm run install-all

# Seed the database (requires MongoDB running)
npm run seed

# Start both frontend and backend in development mode
npm run dev
```

## 🌐 Production Deployment

### Frontend Deployment (Vercel - Recommended)

1. **Build the frontend**
   ```bash
   cd thinkclicks-clone
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   ```

3. **Environment Variables**
   Set these in your Vercel dashboard:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```

### Backend Deployment (Railway - Recommended)

1. **Prepare for deployment**
   ```bash
   cd thinkclicks-backend
   ```

2. **Deploy to Railway**
   - Connect your GitHub repository to Railway
   - Set the root directory to `thinkclicks-backend`
   - Railway will automatically detect and deploy your Node.js app

3. **Environment Variables**
   Set these in Railway dashboard:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/thinkclicks
   JWT_SECRET=your-production-jwt-secret-key
   FRONTEND_URL=https://your-frontend-domain.com
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_FROM=noreply@thinkclicks.biz
   ADMIN_EMAIL=admin@thinkclicks.biz
   ADMIN_PASSWORD=your-secure-admin-password
   ```

4. **Database Setup**
   - Create a MongoDB Atlas cluster
   - Update MONGODB_URI with your Atlas connection string
   - Run the seeder: `node seeder.js`

### Alternative Deployment Options

#### Frontend Alternatives
- **Netlify**: Similar to Vercel, drag and drop build folder
- **AWS S3 + CloudFront**: For enterprise deployments
- **GitHub Pages**: For static hosting

#### Backend Alternatives
- **Heroku**: Classic PaaS platform
- **DigitalOcean App Platform**: Simple container deployment
- **AWS Elastic Beanstalk**: Enterprise-grade deployment

## 🔧 Configuration for Production

### Security Checklist
- [ ] Change default admin password
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable MongoDB authentication
- [ ] Use environment variables for secrets

### Performance Optimization
- [ ] Enable gzip compression
- [ ] Set up CDN for static assets
- [ ] Optimize images
- [ ] Enable caching headers
- [ ] Monitor application performance

## 📊 Monitoring and Maintenance

### Recommended Tools
- **Frontend**: Vercel Analytics, Google Analytics
- **Backend**: Railway Metrics, MongoDB Atlas Monitoring
- **Uptime**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry

### Regular Maintenance
- Update dependencies monthly
- Monitor database performance
- Review security logs
- Backup database regularly
- Test contact form functionality

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure FRONTEND_URL is set correctly in backend
   - Check CORS configuration in server.js

2. **Database Connection Issues**
   - Verify MongoDB URI format
   - Check network access in MongoDB Atlas
   - Ensure database user has proper permissions

3. **Email Not Sending**
   - Verify email service credentials
   - Check spam folders
   - Test with a different email provider

4. **Admin Login Issues**
   - Ensure admin user exists in database
   - Check JWT secret configuration
   - Verify password hashing

### Environment-Specific Issues

#### Development
- Ensure MongoDB is running locally
- Check port conflicts (3000, 5000)
- Verify all dependencies are installed

#### Production
- Check environment variables are set
- Verify build process completed successfully
- Monitor application logs for errors

## 📞 Support

If you encounter issues during deployment:

1. Check the application logs
2. Verify all environment variables
3. Test API endpoints manually
4. Review the troubleshooting section
5. Create an issue in the repository

---

**Happy Deploying! 🚀**