import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const MyListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    crop: '',
    quantity: '',
    expectedPrice: '',
    location: '',
    description: '',
    harvestDate: '',
  });

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await api.get('/farmer/crop-listings');
      setListings(response.data.listings);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/farmer/crop-listings', formData);
      alert('Listing created successfully! Waiting for admin approval.');
      resetForm();
      fetchListings();
    } catch (error) {
      alert('Failed to create listing');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this listing?')) {
      try {
        await api.delete(`/farmer/crop-listings/${id}`);
        alert('Listing deleted');
        fetchListings();
      } catch (error) {
        alert('Failed to delete');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      crop: '',
      quantity: '',
      expectedPrice: '',
      location: '',
      description: '',
      harvestDate: '',
    });
    setShowForm(false);
  };

  if (loading) return <><Navbar /><div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div></>;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold">My Crop Listings</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? 'Cancel' : '+ Post Crop for Sale'}
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-4">Post New Listing</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Crop Name</label>
                  <input type="text" value={formData.crop} onChange={(e) => setFormData({ ...formData, crop: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Quantity (Quintals)</label>
                  <input type="number" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Expected Price (₹/Quintal)</label>
                  <input type="number" value={formData.expectedPrice} onChange={(e) => setFormData({ ...formData, expectedPrice: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Harvest Date</label>
                  <input type="date" value={formData.harvestDate} onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })} required className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description (Optional)</label>
                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="input-field" placeholder="Any additional details about the crop..." />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary">Post Listing</button>
                <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="grid gap-6">
          {listings.map((listing) => (
            <div key={listing._id} className="card">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold">{listing.crop}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${listing.status === 'approved' ? 'bg-green-100 text-green-800' : listing.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : listing.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                      {listing.status}
                    </span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mb-3">
                    <p className="text-gray-700"><strong>Quantity:</strong> {listing.quantity} quintals</p>
                    <p className="text-gray-700"><strong>Price:</strong> ₹{listing.expectedPrice}/quintal</p>
                    <p className="text-gray-700"><strong>Location:</strong> {listing.location}</p>
                    <p className="text-gray-700"><strong>Harvest Date:</strong> {new Date(listing.harvestDate).toLocaleDateString()}</p>
                  </div>
                  {listing.description && (
                    <p className="text-gray-600 mb-3">{listing.description}</p>
                  )}
                  {listing.buyerInterest && listing.buyerInterest.length > 0 && (
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="font-semibold text-blue-900">Buyer Interest: {listing.buyerInterest.length}</p>
                    </div>
                  )}
                </div>
                {listing.status !== 'sold' && (
                  <button onClick={() => handleDelete(listing._id)} className="text-red-600 hover:text-red-700">
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
          {listings.length === 0 && (
            <div className="card text-center text-gray-500">You haven't posted any listings yet</div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyListings;
