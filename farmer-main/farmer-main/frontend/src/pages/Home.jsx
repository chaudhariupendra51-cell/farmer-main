import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-slow"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-slow animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-info-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-slow animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-6 py-2 bg-gradient-to-r from-primary-500 to-green-400 text-white rounded-full text-sm font-semibold shadow-lg animate-pulse-slow">
              🌾 Revolutionizing Agriculture
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
            <span className="gradient-text">Smart Agriculture</span>
            <br />
            <span className="text-gray-800">Platform</span>
          </h1>
          <p className="text-2xl text-gray-700 mb-8 font-medium">
            Empowering Farmers with Modern Technology 🚀
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20 animate-slide-up">
          {/* Admin Portal Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-lg opacity-25 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-10 border-2 border-transparent hover:border-blue-500 transition-all duration-300 transform hover:scale-105">
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Admin Portal
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Comprehensive dashboard to manage farmers, crop advisories, market prices, and government schemes
                </p>
              </div>
              <div className="space-y-4">
                <Link to="/admin/login" className="block w-full btn-primary text-center">
                  🔐 Admin Login
                </Link>
                <Link to="/admin/register" className="block w-full btn-secondary text-center">
                  📝 Create Admin Account
                </Link>
              </div>
            </div>
          </div>

          {/* Farmer Portal Card */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-10 border-2 border-transparent hover:border-green-500 transition-all duration-300 transform hover:scale-105">
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Farmer Portal
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Access personalized crop advisories, real-time market prices, and government schemes in your language
                </p>
              </div>
              <div className="space-y-4">
                <Link to="/farmer/login" className="block w-full btn-primary text-center">
                  🌾 Farmer Login
                </Link>
                <Link to="/farmer/register" className="block w-full btn-secondary text-center">
                  ✨ Register Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Powerful Features 💪
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-gradient text-center group">
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🌾</div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Crop Advisory</h3>
              <p className="text-gray-700 leading-relaxed">
                Get expert advice on sowing, fertilizer application, and pest control tailored to your crops and region
              </p>
            </div>
            <div className="card-gradient text-center group">
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">💰</div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Market Prices</h3>
              <p className="text-gray-700 leading-relaxed">
                Real-time crop prices, demand predictions, and market trends to help you sell at the right time
              </p>
            </div>
            <div className="card-gradient text-center group">
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🏛️</div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Government Schemes</h3>
              <p className="text-gray-700 leading-relaxed">
                Access subsidies, loans, insurance, and training programs with eligibility checking
              </p>
            </div>
          </div>
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
            <div className="text-4xl mb-3">🌍</div>
            <h4 className="font-semibold text-gray-900 mb-1">10 Languages</h4>
            <p className="text-sm text-gray-600">Full multilingual support</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
            <div className="text-4xl mb-3">⚡</div>
            <h4 className="font-semibold text-gray-900 mb-1">Real-time Updates</h4>
            <p className="text-sm text-gray-600">Instant notifications</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
            <div className="text-4xl mb-3">🔒</div>
            <h4 className="font-semibold text-gray-900 mb-1">Secure & Safe</h4>
            <p className="text-sm text-gray-600">Your data is protected</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
            <div className="text-4xl mb-3">📱</div>
            <h4 className="font-semibold text-gray-900 mb-1">Mobile Friendly</h4>
            <p className="text-sm text-gray-600">Access anywhere</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
