# Deployment Guide

## 🚀 Local Development (Completed)

Your application is ready to run locally. See QUICKSTART.md for instructions.

## 🌐 Production Deployment Options

### Option 1: Netlify (Frontend) + Heroku (Backend)

#### Frontend Deployment on Netlify

1. **Build the React app:**
```bash
cd extracurricular-frontend
npm run build
```

2. **Deploy to Netlify:**
   - Go to https://www.netlify.com/
   - Sign up/Login
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `build` folder
   - Your site will be live at: `https://your-app-name.netlify.app`

3. **Update API URLs:**
   - Create `.env.production` in frontend:
   ```
   REACT_APP_API_URL=https://your-backend-url.herokuapp.com
   ```
   - Update axios calls to use: `process.env.REACT_APP_API_URL`

#### Backend Deployment on Heroku

1. **Install Heroku CLI:**
   - Download from: https://devcenter.heroku.com/articles/heroku-cli

2. **Create Heroku app:**
```bash
cd backend
heroku login
heroku create your-app-name
```

3. **Add MySQL Database:**
```bash
heroku addons:create jawsdb:kitefin
```

4. **Set Environment Variables:**
```bash
heroku config:set JWT_SECRET=your_secret_key
```

5. **Deploy:**
```bash
git init
git add .
git commit -m "Initial deployment"
git push heroku main
```

### Option 2: Vercel (Frontend) + Railway (Backend + DB)

#### Frontend on Vercel

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd extracurricular-frontend
vercel
```

#### Backend on Railway

1. Go to https://railway.app/
2. Create new project
3. Add MySQL database
4. Deploy from GitHub or local
5. Set environment variables
6. Get production URL

### Option 3: Full Stack on Render

1. Go to https://render.com/
2. Create PostgreSQL/MySQL database
3. Create Web Service for backend
4. Create Static Site for frontend
5. Connect and deploy

### Option 4: DigitalOcean/AWS

For production-grade deployment:
1. Set up VPS/EC2 instance
2. Install Node.js and MySQL
3. Configure Nginx reverse proxy
4. Set up SSL with Let's Encrypt
5. Use PM2 for process management

## 📝 Pre-Deployment Checklist

### Frontend
- [ ] Update API URLs to production
- [ ] Test build locally: `npm run build`
- [ ] Optimize images and assets
- [ ] Enable production mode
- [ ] Add error boundary
- [ ] Test on different browsers
- [ ] Check mobile responsiveness

### Backend
- [ ] Set secure JWT secret
- [ ] Configure CORS for production domain
- [ ] Set up production database
- [ ] Migrate database schema
- [ ] Add rate limiting
- [ ] Set up logging
- [ ] Configure SSL/HTTPS
- [ ] Test all API endpoints

### Database
- [ ] Backup local data
- [ ] Create production database
- [ ] Run schema.sql on production
- [ ] Update connection strings
- [ ] Set up automated backups
- [ ] Configure database users/permissions

## 🔒 Security Best Practices

1. **Never commit sensitive data:**
   - Add `.env` to `.gitignore`
   - Use environment variables
   - Rotate JWT secrets regularly

2. **Backend Security:**
   - Enable CORS only for your domain
   - Add rate limiting
   - Validate all inputs
   - Use HTTPS only
   - Set secure headers

3. **Database Security:**
   - Use strong passwords
   - Limit database access
   - Regular backups
   - Monitor for suspicious activity

## 📊 Performance Optimization

### Frontend
- Code splitting
- Lazy loading components
- Image optimization
- Minification (automatic with build)
- CDN for static assets

### Backend
- Database indexing (already done)
- Query optimization
- Caching with Redis
- Load balancing
- Compression middleware

## 🔍 Monitoring

### Tools to Consider:
- **Frontend:** Google Analytics, Sentry
- **Backend:** New Relic, DataDog
- **Uptime:** UptimeRobot, Pingdom
- **Logs:** Papertrail, LogDNA

## 📧 Post-Deployment

1. **Test all features:**
   - User registration/login
   - Event creation (admin)
   - Event registration (student)
   - Dashboard analytics
   - Dark mode toggle
   - Mobile responsiveness

2. **Monitor:**
   - Server uptime
   - Database performance
   - Error logs
   - User activity

3. **Maintain:**
   - Regular updates
   - Security patches
   - Database backups
   - Performance monitoring

## 🆘 Rollback Plan

If deployment fails:
1. Keep previous version available
2. Have database backup
3. Document rollback procedure
4. Test rollback in staging first

## 📱 Domain Setup

1. Buy domain (GoDaddy, Namecheap)
2. Point DNS to hosting provider
3. Set up SSL certificate
4. Configure custom domain in hosting

## 🎯 Success Criteria

Your app is successfully deployed when:
- ✅ Frontend accessible via HTTPS
- ✅ Backend API responding
- ✅ Database connected
- ✅ Authentication working
- ✅ All features functional
- ✅ Mobile responsive
- ✅ No console errors
- ✅ Fast load times (<3s)

## 📚 Resources

- React Deployment: https://create-react-app.dev/docs/deployment/
- Node.js Best Practices: https://github.com/goldbergyoni/nodebestpractices
- MySQL Performance: https://dev.mysql.com/doc/refman/8.0/en/optimization.html

Good luck with your deployment! 🚀
