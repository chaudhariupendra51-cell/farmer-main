import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminRegister from './pages/admin/AdminRegister';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageFarmers from './pages/admin/ManageFarmers';
import ManageAdvisories from './pages/admin/ManageAdvisories';
import ManageAlerts from './pages/admin/ManageAlerts';
import ManageMarketPrices from './pages/admin/ManageMarketPrices';
import ManageCropListings from './pages/admin/ManageCropListings';
import ManageSchemes from './pages/admin/ManageSchemes';

// Farmer Pages
import FarmerLogin from './pages/farmer/FarmerLogin';
import FarmerRegister from './pages/farmer/FarmerRegister';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import ViewAdvisories from './pages/farmer/ViewAdvisories';
import ViewMarketPrices from './pages/farmer/ViewMarketPrices';
import ViewSchemes from './pages/farmer/ViewSchemes';
import MyListings from './pages/farmer/MyListings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/farmers"
              element={
                <ProtectedRoute adminOnly>
                  <ManageFarmers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/advisories"
              element={
                <ProtectedRoute adminOnly>
                  <ManageAdvisories />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/alerts"
              element={
                <ProtectedRoute adminOnly>
                  <ManageAlerts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/market-prices"
              element={
                <ProtectedRoute adminOnly>
                  <ManageMarketPrices />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/crop-listings"
              element={
                <ProtectedRoute adminOnly>
                  <ManageCropListings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/schemes"
              element={
                <ProtectedRoute adminOnly>
                  <ManageSchemes />
                </ProtectedRoute>
              }
            />

            {/* Farmer Routes */}
            <Route path="/farmer/login" element={<FarmerLogin />} />
            <Route path="/farmer/register" element={<FarmerRegister />} />
            <Route
              path="/farmer/dashboard"
              element={
                <ProtectedRoute farmerOnly>
                  <FarmerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/advisories"
              element={
                <ProtectedRoute farmerOnly>
                  <ViewAdvisories />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/market-prices"
              element={
                <ProtectedRoute farmerOnly>
                  <ViewMarketPrices />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/schemes"
              element={
                <ProtectedRoute farmerOnly>
                  <ViewSchemes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/my-listings"
              element={
                <ProtectedRoute farmerOnly>
                  <MyListings />
                </ProtectedRoute>
              }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
