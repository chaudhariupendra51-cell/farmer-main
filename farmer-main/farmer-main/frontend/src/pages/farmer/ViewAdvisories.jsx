import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ViewAdvisories = () => {
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchAdvisories();
  }, []);

  const fetchAdvisories = async () => {
    try {
      const response = await api.get('/farmer/advisories');
      console.log('Advisories response:', response.data);
      setAdvisories(response.data.advisories || []);
    } catch (error) {
      console.error('Error fetching advisories:', error);
      setError(error.response?.data?.message || 'Failed to load advisories');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Crop Advisories</h1>
          <p className="text-gray-600 mt-2">
            Showing advisories for: {user?.crops?.join(', ') || 'No crops selected'} in {user?.location}
          </p>
        </div>

        {error && (
          <div className="card bg-red-50 border border-red-200 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="grid gap-6">
          {advisories && advisories.length > 0 ? (
            advisories.map((advisory) => (
              <div key={advisory._id} className="card">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{advisory.crop}</h3>
                  <p className="text-gray-600">{advisory.region} • {advisory.season}</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">🌱 Sowing Advice:</h4>
                    <p className="text-gray-700">{advisory.sowingAdvice || 'Not available'}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">🧪 Fertilizer Advice:</h4>
                    <p className="text-gray-700">{advisory.fertilizerAdvice || 'Not available'}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">🐛 Pest Control Advice:</h4>
                    <p className="text-gray-700">{advisory.pestControlAdvice || 'Not available'}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🌾</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No Advisories Available
                </h3>
                <p className="text-gray-600 mb-4">
                  There are currently no crop advisories for your selected crops ({user?.crops?.join(', ') || 'none'}) in {user?.location}.
                </p>
                <p className="text-sm text-gray-500">
                  Contact your administrator to add advisories for your region.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ViewAdvisories;
