# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Configure Backend

Create a `.env` file in the `backend` folder (already created for you):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-agriculture
JWT_SECRET=smart_agriculture_secret_2024_change_this
JWT_REFRESH_SECRET=smart_agriculture_refresh_secret_2024_change_this
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d
NODE_ENV=development
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
# Or run mongod directly
mongod
```

**Mac/Linux:**
```bash
# Using brew
brew services start mongodb-community
# Or run mongod directly
mongod
```

**Using MongoDB Atlas (Cloud):**
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update `MONGODB_URI` in `.env` with your Atlas connection string

### Step 4: Run the Application

Open **two terminals**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
You should see: `Server running on port 5000` and `MongoDB Connected`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:3000`

### Step 5: Access the Application

Open your browser and go to: **http://localhost:3000**

## 🎯 Test the Application

### Create Admin Account
1. Click "Admin Register"
2. Fill in:
   - Name: `Admin User`
   - Email: `admin@test.com`
   - Password: `admin123`
3. Click Register
4. You'll be redirected to Admin Dashboard

### Create Farmer Account
1. Go back to home (or logout)
2. Click "Farmer Register"
3. Fill in:
   - Name: `Test Farmer`
   - Mobile: `9876543210`
   - Location: `Mumbai`
   - Preferred Language: `English`
   - Crops: `Rice, Wheat`
   - Password: `farmer123`
4. Click Register
5. You'll be redirected to Farmer Dashboard

## 📱 Key Features to Test

### As Admin:
- ✅ View dashboard statistics
- ✅ Create crop advisories (multilingual)
- ✅ Post weather alerts
- ✅ Update market prices
- ✅ Manage farmers
- ✅ Create government schemes

### As Farmer:
- ✅ View personalized dashboard
- ✅ Access crop advisories in preferred language
- ✅ Check weather alerts
- ✅ Browse market prices
- ✅ Post crops for sale
- ✅ Explore government schemes

## 🛠️ Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```bash
mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in `.env` file
```env
PORT=5001
```

### Cannot GET /api/...
**Solution:** Make sure backend server is running on port 5000

### CORS Error
**Solution:** Backend already has CORS enabled. Make sure both servers are running.

### Module Not Found
**Solution:** Install dependencies
```bash
npm install
```

## 📚 API Testing with Postman/Thunder Client

### Register Admin
```
POST http://localhost:5000/api/auth/admin/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "admin123"
}
```

### Login Admin
```
POST http://localhost:5000/api/auth/admin/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "admin123"
}
```

### Get Dashboard Stats (Protected)
```
GET http://localhost:5000/api/admin/dashboard
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## 🎨 Customization

### Change Theme Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Change these values
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
  }
}
```

### Add More Languages
Edit `frontend/src/context/LanguageContext.jsx` to add more languages to the array.

## 📦 Build for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```
This creates a `dist` folder with optimized production files.

## ✨ Next Steps

1. Explore all admin features
2. Create multiple farmer accounts to test different scenarios
3. Add sample data (advisories, alerts, market prices)
4. Test multilingual support by changing farmer language
5. Customize the styling to match your branding

## 🆘 Need Help?

Check the main [README.md](README.md) for:
- Complete API documentation
- Detailed feature list
- Project structure
- Security features

Happy Farming! 🌾
