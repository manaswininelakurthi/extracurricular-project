# Database Setup Instructions

## Method 1: Using MySQL Command Line (Recommended)

### Step 1: Open MySQL Command Line
1. Press Windows Key + R
2. Type: `mysql -u root -p`
3. Press Enter
4. Enter your MySQL password when prompted

### Step 2: Run the Schema File

**Windows:**
```sql
source C:/Users/n mallikarjuna/OneDrive/Documents/Desktop/extracurricular-project/backend/database/schema.sql
```

**OR copy-paste the path with forward slashes:**
```sql
source C:\Users\n mallikarjuna\OneDrive\Documents\Desktop\extracurricular-project\backend\database\schema.sql
```

### Step 3: Verify Database Created
```sql
USE extracurricular_db;
SHOW TABLES;
```

You should see 5 tables:
- events
- notifications
- participation_points
- registrations
- users

### Step 4: Check Sample Data
```sql
-- Check users
SELECT id, name, email, role FROM users;

-- Check events
SELECT id, title, category, event_date FROM events;

-- Check registrations
SELECT * FROM registrations;
```

## Method 2: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your local MySQL instance
3. Click "File" → "Open SQL Script"
4. Navigate to: `backend/database/schema.sql`
5. Click the lightning bolt icon (⚡) to execute
6. Refresh the SCHEMAS panel to see `extracurricular_db`

## Method 3: Using phpMyAdmin (XAMPP/WAMP users)

1. Open phpMyAdmin (usually http://localhost/phpmyadmin)
2. Click "Import" tab
3. Choose file: `backend/database/schema.sql`
4. Click "Go"
5. Database will be created automatically

## Method 4: Manual Copy-Paste

If source command doesn't work:

1. Open the `schema.sql` file in a text editor
2. Copy ALL the content
3. In MySQL command line or Workbench, paste the content
4. Execute

## Verify Setup is Complete

After running the schema, verify:

```sql
-- Switch to the database
USE extracurricular_db;

-- Count tables (should be 5)
SELECT COUNT(*) FROM information_schema.tables 
WHERE table_schema = 'extracurricular_db';

-- Count users (should be 4: 1 admin + 3 students)
SELECT COUNT(*) FROM users;

-- Count events (should be 6)
SELECT COUNT(*) FROM events;

-- Count registrations (should be 5)
SELECT COUNT(*) FROM registrations;
```

## What Gets Created

### Tables:
1. **users** - Stores admin and student accounts
2. **events** - All extracurricular activities
3. **registrations** - Student event registrations
4. **notifications** - User notifications
5. **participation_points** - Points tracking

### Sample Data:

**Admin Account:**
- Email: admin@college.edu
- Password: admin123

**Student Accounts:**
1. john@student.edu / student123
2. jane@student.edu / student123
3. alice@student.edu / student123

**Sample Events:**
1. Annual Tech Fest
2. Basketball Tournament
3. Drama Club Performance
4. Coding Workshop
5. Music Festival
6. Environment Awareness Camp

## Troubleshooting

### Error: "Access denied for user"
**Solution:** Make sure you're using the correct MySQL password

### Error: "Unknown database"
**Solution:** The schema.sql creates the database. Run the entire file.

### Error: "Table already exists"
**Solution:** The schema drops existing tables first. This is normal.

### Error: "Cannot read file"
**Solution:** Make sure the path has forward slashes (/) not backslashes (\)

### Path with spaces
If your path has spaces, wrap it in quotes:
```sql
source "C:/Users/n mallikarjuna/OneDrive/Documents/Desktop/extracurricular-project/backend/database/schema.sql"
```

## Next Steps

After database setup:
1. Update `backend/.env` with your MySQL password
2. Run `npm install` in backend folder
3. Run `npm start` to start the server
4. Verify connection by visiting http://localhost:5000/api/health

## Need Help?

Check the main README.md or QUICKSTART.md for complete setup instructions.
