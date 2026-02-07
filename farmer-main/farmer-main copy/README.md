# Smart Agriculture Platform – Admin & Farmer System

A full-stack web application for managing agricultural operations with separate portals for Admin and Farmer users.

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Context API for state management

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication (Access + Refresh Tokens)
- bcryptjs for password hashing

## Features

### Authentication
- ✅ Admin Registration & Login
- ✅ Farmer Registration & Login (with language selection)
- ✅ JWT-based authentication with refresh tokens
- ✅ Protected routes for Admin and Farmer

### Admin Dashboard
- View total farmers, active crops, weather alerts, and market listings
- **Farmer Management**: View, update, and manage farmer status
- **Crop Advisory Management**: Create and manage multilingual crop advisories
- **Weather & Pest Alerts**: Create region-based alerts
- **Market Price Management**: CRUD operations for crop prices
- **Crop Listing Approval**: Approve/reject farmer crop listings
- **Government Schemes**: Manage schemes with multilingual content

### Farmer Dashboard
- Personalized dashboard with crop advisories
- View weather alerts for their region
- Access market prices for their crops
- Post crops for sale
- View government schemes with eligibility checking
- **Multilingual Support**: Content in 10 Indian languages

### Multilingual Support
Languages supported:
- English (en)
- Hindi (hi)
- Tamil (ta)
- Telugu (te)
- Malayalam (ml)
- Kannada (kn)
- Marathi (mr)
- Gujarati (gu)
- Punjabi (pa)
- Bengali (bn)

## Project Structure

```
farmer/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   └── farmerController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Farmer.js
│   │   ├── CropAdvisory.js
│   │   ├── WeatherAlert.js
│   │   ├── MarketPrice.js
│   │   ├── CropListing.js
│   │   └── GovernmentScheme.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   └── farmerRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── LanguageSelector.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── LanguageContext.jsx
    │   ├── config/
    │   │   └── api.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── admin/
    │   │   │   ├── AdminLogin.jsx
    │   │   │   ├── AdminRegister.jsx
    │   │   │   └── AdminDashboard.jsx
    │   │   └── farmer/
    │   │       ├── FarmerLogin.jsx
    │   │       ├── FarmerRegister.jsx
    │   │       └── FarmerDashboard.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-agriculture
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d
NODE_ENV=development
```

4. Make sure MongoDB is running:
```bash
# For local MongoDB
mongod
```

5. Start the backend server:
```bash
npm run dev
# or
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes
```
POST /api/auth/admin/register    - Register admin
POST /api/auth/admin/login       - Login admin
POST /api/auth/farmer/register   - Register farmer
POST /api/auth/farmer/login      - Login farmer
GET  /api/auth/me                - Get current user
POST /api/refresh-token          - Refresh access token
```

### Admin Routes (Protected)
```
GET    /api/admin/dashboard           - Get dashboard stats
GET    /api/admin/farmers             - Get all farmers
PUT    /api/admin/farmers/:id         - Update farmer
PATCH  /api/admin/farmers/:id/status  - Update farmer status

GET    /api/admin/advisories          - Get all advisories
POST   /api/admin/advisories          - Create advisory
PUT    /api/admin/advisories/:id      - Update advisory
DELETE /api/admin/advisories/:id      - Delete advisory

GET    /api/admin/alerts              - Get all alerts
POST   /api/admin/alerts              - Create alert
PUT    /api/admin/alerts/:id          - Update alert
DELETE /api/admin/alerts/:id          - Delete alert

GET    /api/admin/market-prices       - Get all market prices
POST   /api/admin/market-prices       - Create market price
PUT    /api/admin/market-prices/:id   - Update market price
DELETE /api/admin/market-prices/:id   - Delete market price

GET    /api/admin/crop-listings       - Get all crop listings
PATCH  /api/admin/crop-listings/:id/status - Approve/reject listing

GET    /api/admin/schemes             - Get all schemes
POST   /api/admin/schemes             - Create scheme
PUT    /api/admin/schemes/:id         - Update scheme
DELETE /api/admin/schemes/:id         - Delete scheme
```

### Farmer Routes (Protected)
```
GET    /api/farmer/profile            - Get farmer profile
PUT    /api/farmer/profile            - Update farmer profile
GET    /api/farmer/dashboard          - Get personalized dashboard

GET    /api/farmer/advisories         - Get crop advisories
GET    /api/farmer/alerts             - Get weather alerts
GET    /api/farmer/weather            - Get weather forecast

GET    /api/farmer/market-prices      - Get market prices
GET    /api/farmer/crop-listings      - Get my crop listings
POST   /api/farmer/crop-listings      - Create crop listing
PUT    /api/farmer/crop-listings/:id  - Update crop listing
DELETE /api/farmer/crop-listings/:id  - Delete crop listing

GET    /api/farmer/schemes            - Get government schemes
POST   /api/farmer/schemes/check-eligibility - Check eligibility
```

## Usage

### Admin Portal

1. Visit `http://localhost:3000`
2. Click on "Admin Register" to create an admin account
3. Login with your credentials
4. Access the admin dashboard to:
   - Manage farmers
   - Create crop advisories
   - Post weather alerts
   - Update market prices
   - Approve crop listings
   - Manage government schemes

### Farmer Portal

1. Visit `http://localhost:3000`
2. Click on "Farmer Register" to create a farmer account
3. Select your preferred language during registration
4. Login with your mobile number and password
5. Access the farmer dashboard to:
   - View personalized crop advisories
   - Check weather alerts
   - Browse market prices
   - Post crops for sale
   - Explore government schemes

## Authentication Flow

1. User registers/logs in
2. Backend generates JWT access token (24h) and refresh token (7d)
3. Tokens are stored in localStorage
4. Access token is sent with every API request
5. If access token expires, refresh token is used to get new access token
6. If refresh token expires, user must login again

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes on both frontend and backend
- Role-based access control (Admin/Farmer)
- Refresh token mechanism
- Input validation

## Development Notes

- The backend uses ES6 modules (`"type": "module"` in package.json)
- All multilingual fields are stored as objects with language codes
- The farmer dashboard automatically filters content based on farmer's crops and location
- Market price trends and demand predictions are placeholder logic (can be enhanced)

## Future Enhancements

- Real-time weather API integration
- SMS notifications for alerts
- Image upload for crop listings
- Advanced analytics and reporting
- Mobile app version
- Payment gateway integration for direct selling
- AI-based crop disease detection
- Soil health monitoring

## License

MIT

## Support

For issues and questions, please contact your development team.
