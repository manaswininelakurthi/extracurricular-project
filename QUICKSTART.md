# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Setup MySQL Database (2 minutes)

**Option A: Using MySQL Command Line**
```bash
# Open MySQL command line or MySQL Workbench
mysql -u root -p

# When prompted, enter your MySQL password
# Then paste this command:
source C:/Users/n mallikarjuna/OneDrive/Documents/Desktop/extracurricular-project/backend/database/schema.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Go to File → Open SQL Script
4. Select `backend/database/schema.sql`
5. Click the lightning bolt icon to execute

### Step 2: Configure Backend (1 minute)

```bash
# Navigate to backend folder
cd backend

# Edit .env file and update your MySQL password:
# Open backend/.env in any text editor and change:
DB_PASSWORD=your_actual_mysql_password

# Install dependencies
npm install
```

### Step 3: Start Backend Server (30 seconds)

```bash
# Make sure you're in the backend folder
npm start

# You should see: "Server is running on port 5000"
```

### Step 4: Start Frontend (1 minute)

**Open a NEW terminal window** (keep backend running)

```bash
# Navigate to frontend folder
cd extracurricular-frontend

# Install dependencies (first time only)
npm install

# Start the app
npm start

# Browser will open automatically at http://localhost:3000
```

### Step 5: Login & Explore (30 seconds)

**Login credentials are displayed on the login page!**

**Admin Login:**
- Email: `admin@college.edu`
- Password: `admin123`

**Student Login:**
- Email: `john@student.edu`
- Password: `student123`

## ✅ What You Can Do

### As a Student:
1. Browse 6 pre-loaded events
2. Filter events by category
3. Register for events
4. View your dashboard with stats
5. Cancel registrations
6. Toggle dark mode 🌓

### As an Admin:
1. View analytics dashboard with charts
2. Create new events
3. Delete events
4. View student participation
5. See event statistics
6. Monitor registrations

## 🐛 Common Issues

### Issue: "Cannot connect to database"
**Solution:** Make sure MySQL is running and password in `.env` is correct

### Issue: "Port 3000 already in use"
**Solution:** Close other React apps or change port in `package.json`

### Issue: "npm install fails"
**Solution:** Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Backend not starting
**Solution:** Make sure you're in the `backend` folder when running `npm start`

## 📝 Quick Commands Reference

```bash
# Start Backend (Terminal 1)
cd backend
npm start

# Start Frontend (Terminal 2)
cd extracurricular-frontend
npm start

# Stop servers
Ctrl + C (in each terminal)
```

## 🎯 Testing Checklist

- [ ] Login as admin
- [ ] Create a new event
- [ ] View admin dashboard charts
- [ ] Login as student
- [ ] Browse events with filters
- [ ] Register for an event
- [ ] View student dashboard
- [ ] Cancel a registration
- [ ] Toggle dark mode
- [ ] Test responsive design (resize browser)

## 🎉 You're All Set!

The application should now be running with:
- ✅ Backend API on http://localhost:5000
- ✅ Frontend app on http://localhost:3000
- ✅ Sample data loaded
- ✅ Ready to use!

Enjoy exploring the platform! 🚀
