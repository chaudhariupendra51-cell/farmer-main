import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ViewMarketPrices = () => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    try {
      const response = await api.get('/farmer/market-prices');
      setPrices(response.data.prices);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <><Navbar /><div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div></>;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Market Prices</h1>
        <div className="card overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crop</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Region</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price/Quintal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Demand</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y">
              {prices.map((price) => (
                <tr key={price._id}>
                  <td className="px-6 py-4 font-medium text-gray-900">{price.crop}</td>
                  <td className="px-6 py-4 text-gray-600">{price.region}</td>
                  <td className="px-6 py-4 font-bold text-green-600 text-lg">₹{price.pricePerQuintal}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${price.demandLevel === 'very-high' || price.demandLevel === 'high' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {price.demandLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${price.trend === 'rising' ? 'bg-green-100 text-green-800' : price.trend === 'falling' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                      {price.trend === 'rising' ? '📈 ' : price.trend === 'falling' ? '📉 ' : '➡️ '}{price.trend}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{new Date(price.marketDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {prices.length === 0 && (
            <div className="text-center py-8 text-gray-500">No market prices available for your crops</div>
          )}
        </div>
      </div>
    </>
  );
};

export default ViewMarketPrices;
