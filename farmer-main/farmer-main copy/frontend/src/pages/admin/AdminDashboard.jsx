import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">
              <span className="gradient-text">Admin Dashboard</span>
            </h1>
            <p className="text-gray-600 text-lg">Welcome back! Here's your overview 👋</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 animate-slide-up">
            <div className="stat-card from-blue-500 to-blue-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-blue-100 text-sm font-medium mb-1">Total Farmers</p>
                  <h3 className="text-4xl font-bold">{stats?.totalFarmers || 0}</h3>
                </div>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">👥</span>
                </div>
              </div>
              <p className="text-blue-100 text-sm">
                ✅ Active: <span className="font-semibold">{stats?.activeFarmers || 0}</span>
              </p>
            </div>

            <div className="stat-card from-green-500 to-green-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-green-100 text-sm font-medium mb-1">Active Crops</p>
                  <h3 className="text-4xl font-bold">{stats?.activeCrops || 0}</h3>
                </div>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🌾</span>
                </div>
              </div>
              <p className="text-green-100 text-sm">Different crop varieties</p>
            </div>

            <div className="stat-card from-orange-500 to-orange-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-orange-100 text-sm font-medium mb-1">Weather Alerts</p>
                  <h3 className="text-4xl font-bold">{stats?.activeAlerts || 0}</h3>
                </div>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">⚠️</span>
                </div>
              </div>
              <p className="text-orange-100 text-sm">Active warnings</p>
            </div>

            <div className="stat-card from-purple-500 to-purple-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-purple-100 text-sm font-medium mb-1">Market Listings</p>
                  <h3 className="text-4xl font-bold">{stats?.marketListings || 0}</h3>
                </div>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">💰</span>
                </div>
              </div>
              <p className="text-purple-100 text-sm">Active price entries</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Actions ⚡</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link to="/admin/farmers" className="group">
                <div className="card-gradient hover:shadow-glow-lg border-2 border-transparent hover:border-blue-400">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">👥</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Manage Farmers</h3>
                      <p className="text-sm text-gray-600">{stats?.totalFarmers || 0} registered</p>
                    </div>
                  </div>
                  <p className="text-gray-600">View, update, and manage farmer accounts</p>
                </div>
              </Link>

              <Link to="/admin/advisories" className="group">
                <div className="card-gradient hover:shadow-glow-lg border-2 border-transparent hover:border-green-400">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">🌾</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Crop Advisories</h3>
                      <p className="text-sm text-gray-600">Multilingual content</p>
                    </div>
                  </div>
                  <p className="text-gray-600">Create and manage crop advisory content</p>
                </div>
              </Link>

              <Link to="/admin/alerts" className="group">
                <div className="card-gradient hover:shadow-glow-lg border-2 border-transparent hover:border-orange-400">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">⚠️</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Weather Alerts</h3>
                      <p className="text-sm text-gray-600">{stats?.activeAlerts || 0} active</p>
                    </div>
                  </div>
                  <p className="text-gray-600">Post weather and pest alerts for farmers</p>
                </div>
              </Link>

              <Link to="/admin/market-prices" className="group">
                <div className="card-gradient hover:shadow-glow-lg border-2 border-transparent hover:border-purple-400">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">💰</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Market Prices</h3>
                      <p className="text-sm text-gray-600">{stats?.marketListings || 0} listings</p>
                    </div>
                  </div>
                  <p className="text-gray-600">Update crop prices and market information</p>
                </div>
              </Link>

              <Link to="/admin/crop-listings" className="group relative">
                <div className="card-gradient hover:shadow-glow-lg border-2 border-transparent hover:border-red-400">
                  {stats?.pendingListings > 0 && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg animate-bounce">
                      {stats.pendingListings}
                    </div>
                  )}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">📦</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Crop Listings</h3>
                      <p className="text-sm text-gray-600">Pending approval</p>
                    </div>
                  </div>
                  <p className="text-gray-600">Approve/reject farmer crop listings</p>
                </div>
              </Link>

              <Link to="/admin/schemes" className="group">
                <div className="card-gradient hover:shadow-glow-lg border-2 border-transparent hover:border-indigo-400">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">🏛️</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Govt Schemes</h3>
                      <p className="text-sm text-gray-600">{stats?.activeSchemes || 0} active</p>
                    </div>
                  </div>
                  <p className="text-gray-600">Manage government schemes and benefits</p>
                </div>
              </Link>
            </div>
          </div>

          {/* System Overview */}
          <div className="card bg-gradient-to-br from-white to-blue-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span>📊</span> System Overview
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🏛️</span>
                  </div>
                  <span className="text-gray-700 font-medium">Active Government Schemes</span>
                </div>
                <span className="text-2xl font-bold text-primary-600">{stats?.activeSchemes || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center">
                    <span className="text-xl">⏳</span>
                  </div>
                  <span className="text-gray-700 font-medium">Pending Crop Listings</span>
                </div>
                <span className="text-2xl font-bold text-orange-600">{stats?.pendingListings || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
