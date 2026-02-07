import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const FarmerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/farmer/dashboard');
      setDashboard(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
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

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'from-blue-400 to-blue-500',
      medium: 'from-yellow-400 to-yellow-500',
      high: 'from-orange-400 to-orange-500',
      critical: 'from-red-500 to-red-600',
    };
    return colors[severity] || colors.medium;
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8 card-gradient animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  <span className="gradient-text">Welcome back, {dashboard?.farmer?.name}! 👋</span>
                </h1>
                <div className="flex flex-wrap gap-3 mt-3">
                  <span className="badge bg-gradient-to-r from-green-400 to-green-500 text-white">
                    📍 {dashboard?.farmer?.location}
                  </span>
                  {dashboard?.farmer?.crops?.map((crop, idx) => (
                    <span key={idx} className="badge bg-gradient-to-r from-amber-400 to-amber-500 text-white">
                      🌾 {crop}
                    </span>
                  ))}
                </div>
              </div>
              <div className="hidden md:block w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl animate-bounce-slow">
                <span className="text-6xl">🌾</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 animate-slide-up">
            <Link to="/farmer/advisories" className="group">
              <div className="card-gradient text-center hover:shadow-glow-lg border-2 border-transparent hover:border-green-400">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
                  <span className="text-4xl">🌾</span>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">Crop Advisory</h3>
                <p className="text-sm text-gray-600 mb-3">Get expert farming tips</p>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                  {dashboard?.advisories?.length || 0} advisories
                </span>
              </div>
            </Link>

            <Link to="/farmer/market-prices" className="group">
              <div className="card-gradient text-center hover:shadow-glow-lg border-2 border-transparent hover:border-purple-400">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
                  <span className="text-4xl">💰</span>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">Market Prices</h3>
                <p className="text-sm text-gray-600 mb-3">Real-time crop prices</p>
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">
                  {dashboard?.marketPrices?.length || 0} crops
                </span>
              </div>
            </Link>

            <Link to="/farmer/schemes" className="group">
              <div className="card-gradient text-center hover:shadow-glow-lg border-2 border-transparent hover:border-blue-400">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
                  <span className="text-4xl">🏛️</span>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">Govt Schemes</h3>
                <p className="text-sm text-gray-600 mb-3">Benefits & subsidies</p>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                  {dashboard?.schemes?.length || 0} available
                </span>
              </div>
            </Link>

            <Link to="/farmer/my-listings" className="group">
              <div className="card-gradient text-center hover:shadow-glow-lg border-2 border-transparent hover:border-orange-400">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
                  <span className="text-4xl">📦</span>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">My Listings</h3>
                <p className="text-sm text-gray-600 mb-3">Sell your crops</p>
                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-semibold">
                  {dashboard?.myListings?.length || 0} active
                </span>
              </div>
            </Link>
          </div>

          {/* Weather Alerts */}
          {dashboard?.alerts && dashboard.alerts.length > 0 && (
            <div className="card mb-8 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Weather & Pest Alerts</h2>
              </div>
              <div className="space-y-4">
                {dashboard.alerts.map((alert) => (
                  <div key={alert._id} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow border-l-4 border-orange-500">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-lg text-gray-900">{alert.title}</h3>
                        <span className={`badge bg-gradient-to-r ${getSeverityColor(alert.severity)} text-white`}>
                          {alert.severity}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-3">{alert.description}</p>
                    {alert.affectedCrops && alert.affectedCrops.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {alert.affectedCrops.map((crop, idx) => (
                          <span key={idx} className="badge bg-gray-100 text-gray-700">
                            🌾 {crop}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Market Prices */}
          {dashboard?.marketPrices && dashboard.marketPrices.length > 0 && (
            <div className="card mb-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl">💰</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Latest Market Prices</h2>
                </div>
                <Link to="/farmer/market-prices" className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1">
                  View All
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider rounded-tl-xl">Crop</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Region</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Price/Quintal</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider rounded-tr-xl">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {dashboard.marketPrices.slice(0, 5).map((price) => (
                      <tr key={price._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">{price.crop}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{price.region}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                            ₹{price.pricePerQuintal}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`badge ${price.trend === 'rising' ? 'bg-gradient-to-r from-green-400 to-green-500 text-white' : price.trend === 'falling' ? 'bg-gradient-to-r from-red-400 to-red-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            {price.trend === 'rising' ? '📈' : price.trend === 'falling' ? '📉' : '➡️'} {price.trend}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Government Schemes */}
          {dashboard?.schemes && dashboard.schemes.length > 0 && (
            <div className="card">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl">🏛️</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Available Government Schemes</h2>
                </div>
                <Link to="/farmer/schemes" className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-1">
                  View All
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {dashboard.schemes.slice(0, 4).map((scheme) => (
                  <div key={scheme._id} className="p-5 border-2 border-gray-100 rounded-2xl hover:border-primary-300 hover:shadow-lg transition-all bg-gradient-to-br from-white to-blue-50">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📋</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{scheme.name}</h3>
                        <span className="badge bg-primary-100 text-primary-800">
                          {scheme.schemeType}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-2">{scheme.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FarmerDashboard;
