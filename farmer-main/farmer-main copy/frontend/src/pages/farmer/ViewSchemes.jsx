import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ViewSchemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      const response = await api.get('/farmer/schemes');
      setSchemes(response.data.schemes);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkEligibility = async (schemeId) => {
    try {
      const response = await api.post('/farmer/schemes/check-eligibility', { schemeId });
      alert(response.data.message);
    } catch (error) {
      alert('Failed to check eligibility');
    }
  };

  if (loading) return <><Navbar /><div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div></>;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Government Schemes</h1>
        <div className="grid gap-6">
          {schemes.map((scheme) => (
            <div key={scheme._id} className="card border-l-4 border-primary-500">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{scheme.name}</h3>
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                    {scheme.schemeType}
                  </span>
                </div>
                <button onClick={() => checkEligibility(scheme._id)} className="btn-primary">
                  Check Eligibility
                </button>
              </div>

              <p className="text-gray-700 mb-4 text-lg">{scheme.description}</p>

              <div className="space-y-3">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">📋 Eligibility:</h4>
                  <p className="text-blue-800">{scheme.eligibility}</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">💰 Benefits:</h4>
                  <p className="text-green-800">{scheme.benefits}</p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">📝 How to Apply:</h4>
                  <p className="text-purple-800">{scheme.applicationSteps}</p>
                </div>
              </div>

              {scheme.departmentName && (
                <p className="mt-4 text-sm text-gray-600">
                  <strong>Department:</strong> {scheme.departmentName}
                </p>
              )}

              {scheme.applicationLink && (
                <a href={scheme.applicationLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-primary-600 hover:text-primary-700 font-medium">
                  Apply Online →
                </a>
              )}
            </div>
          ))}
          {schemes.length === 0 && (
            <div className="card text-center text-gray-500">No schemes available at the moment</div>
          )}
        </div>
      </div>
    </>
  );
};

export default ViewSchemes;
