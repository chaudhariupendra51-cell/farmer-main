import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ManageMarketPrices = () => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    crop: '',
    region: '',
    pricePerQuintal: '',
    demandLevel: 'medium',
    trend: 'stable',
  });

  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    try {
      const response = await api.get('/admin/market-prices');
      setPrices(response.data.prices);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/admin/market-prices/${editingId}`, formData);
        alert('Price updated');
      } else {
        await api.post('/admin/market-prices', formData);
        alert('Price created');
      }
      resetForm();
      fetchPrices();
    } catch (error) {
      alert('Failed to save');
    }
  };

  const handleEdit = (price) => {
    setEditingId(price._id);
    setFormData({
      crop: price.crop,
      region: price.region,
      pricePerQuintal: price.pricePerQuintal,
      demandLevel: price.demandLevel,
      trend: price.trend,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this price?')) {
      try {
        await api.delete(`/admin/market-prices/${id}`);
        alert('Deleted');
        fetchPrices();
      } catch (error) {
        alert('Failed to delete');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      crop: '',
      region: '',
      pricePerQuintal: '',
      demandLevel: 'medium',
      trend: 'stable',
    });
    setShowForm(false);
    setEditingId(null);
  };

  if (loading) return <><Navbar /><div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div></>;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold">Market Prices ({prices.length})</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? 'Cancel' : '+ Add Price'}
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Crop</label>
                  <input type="text" value={formData.crop} onChange={(e) => setFormData({ ...formData, crop: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Region</label>
                  <input type="text" value={formData.region} onChange={(e) => setFormData({ ...formData, region: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Price per Quintal (₹)</label>
                  <input type="number" value={formData.pricePerQuintal} onChange={(e) => setFormData({ ...formData, pricePerQuintal: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Demand Level</label>
                  <select value={formData.demandLevel} onChange={(e) => setFormData({ ...formData, demandLevel: e.target.value })} className="input-field">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="very-high">Very High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Trend</label>
                  <select value={formData.trend} onChange={(e) => setFormData({ ...formData, trend: e.target.value })} className="input-field">
                    <option value="rising">Rising</option>
                    <option value="stable">Stable</option>
                    <option value="falling">Falling</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'}</button>
                <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="card overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crop</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Region</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price/Quintal</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Demand</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y">
              {prices.map((price) => (
                <tr key={price._id}>
                  <td className="px-6 py-4 font-medium">{price.crop}</td>
                  <td className="px-6 py-4">{price.region}</td>
                  <td className="px-6 py-4 font-semibold text-green-600">₹{price.pricePerQuintal}</td>
                  <td className="px-6 py-4">{price.demandLevel}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${price.trend === 'rising' ? 'bg-green-100 text-green-800' : price.trend === 'falling' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                      {price.trend}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button onClick={() => handleEdit(price)} className="text-primary-600 mr-3">Edit</button>
                    <button onClick={() => handleDelete(price._id)} className="text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ManageMarketPrices;
