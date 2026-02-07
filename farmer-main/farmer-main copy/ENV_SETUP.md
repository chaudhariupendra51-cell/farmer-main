# Environment Configuration Guide

## 🚀 Setup Instructions

### 1. Backend Configuration

The backend uses environment variables from `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-agriculture
JWT_SECRET=smart_agriculture_secret_2024_change_this
JWT_REFRESH_SECRET=smart_agriculture_refresh_secret_2024_change_this
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d
NODE_ENV=development
```

**CORS is enabled for:**
- `http://localhost:3000`
- `http://127.0.0.1:3000`

### 2. Frontend Configuration

Create a `.env` file in the frontend folder:

#### Local Development
```env
VITE_API_URL=http://localhost:5000/api
```

#### Different Backend Port
If your backend runs on a different port (e.g., 8080):
```env
VITE_API_URL=http://localhost:8080/api
```

#### Production/Remote Server
For production or when backend is on a different server:
```env
VITE_API_URL=https://your-backend-domain.com/api
```

#### Network IP (for testing from other devices)
If testing from mobile/tablet on the same network:
```env
VITE_API_URL=http://192.168.1.100:5000/api
```

## 🔧 How to Change Backend Port

### Step 1: Update Backend `.env`
```env
PORT=8080  # Change from 5000 to any available port
```

### Step 2: Update Backend `server.js` CORS
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
}));
```

### Step 3: Update Frontend `.env`
```env
VITE_API_URL=http://localhost:8080/api
```

## 📱 Testing from Mobile/Tablet

### 1. Find your computer's IP address:
**Windows:**
```cmd
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```

### 2. Update Frontend `.env`:
```env
VITE_API_URL=http://192.168.1.100:5000/api
```

### 3. Access from your mobile device:
- Open browser
- Go to: `http://192.168.1.100:3000`

## 🌐 Production Deployment

### Backend Deployment (e.g., Render, Railway, Heroku)

1. Deploy backend to your hosting service
2. Get the deployed URL (e.g., `https://smart-agri-api.onrender.com`)
3. Update frontend `.env`:
```env
VITE_API_URL=https://smart-agri-api.onrender.com/api
```

### Frontend Deployment (e.g., Vercel, Netlify)

1. Build the frontend:
```bash
npm run build
```

2. Deploy the `dist` folder

3. Set environment variable in hosting dashboard:
   - Variable: `VITE_API_URL`
   - Value: `https://your-backend-domain.com/api`

## 🐛 Troubleshooting

### Issue: "Port already in use"
**Solution:** Change the port in `.env` file

### Issue: "CORS error"
**Solution:** Make sure your frontend URL is in the CORS allowed origins list in `server.js`

### Issue: "Cannot connect to backend"
**Solution:** Check that:
1. Backend server is running (`npm run dev`)
2. MongoDB is running
3. `VITE_API_URL` is correct in frontend `.env`

### Issue: "VITE_API_URL is not defined"
**Solution:** Make sure you created `.env` file in frontend folder with `VITE_API_URL` variable

## 📝 Environment Variables Reference

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/smart-agriculture |
| JWT_SECRET | JWT secret key | your_secret_here |
| JWT_REFRESH_SECRET | Refresh token secret | your_refresh_secret_here |
| JWT_EXPIRE | Token expiry time | 24h |
| JWT_REFRESH_EXPIRE | Refresh token expiry | 7d |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000/api |

## ✅ Best Practices

1. **Never commit `.env` files** to git (already in .gitignore)
2. **Use different secrets** in production vs development
3. **Change default ports** if port conflicts occur
4. **Use HTTPS URLs** in production
5. **Keep API URL flexible** with environment variables
