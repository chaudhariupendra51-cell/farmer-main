import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ManageCropListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await api.get('/admin/crop-listings');
      setListings(response.data.listings);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.patch(`/admin/crop-listings/${id}/status`, { status });
      alert(`Listing ${status}`);
      fetchListings();
    } catch (error) {
      alert('Failed to update');
    }
  };

  if (loading) return <><Navbar /><div className="flex items-center justify-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div></>;

  const pendingListings = listings.filter(l => l.status === 'pending');
  const otherListings = listings.filter(l => l.status !== 'pending');

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Crop Listings Management</h1>

        {pendingListings.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Pending Approval ({pendingListings.length})</h2>
            <div className="grid gap-6">
              {pendingListings.map((listing) => (
                <div key={listing._id} className="card border-l-4 border-orange-500">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{listing.crop}</h3>
                      <p className="text-gray-600 mb-2">Farmer: {listing.farmer?.name} ({listing.farmer?.mobile})</p>
                      <p className="text-gray-700">Quantity: {listing.quantity} {listing.unit}</p>
                      <p className="text-gray-700">Expected Price: ₹{listing.expectedPrice}/{listing.unit}</p>
                      <p className="text-gray-700">Location: {listing.location}</p>
                      <p className="text-gray-700">Harvest Date: {new Date(listing.harvestDate).toLocaleDateString()}</p>
                      {listing.description && <p className="text-gray-600 mt-2">{listing.description}</p>}
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleStatusUpdate(listing._id, 'approved')} className="btn-primary">Approve</button>
                      <button onClick={() => handleStatusUpdate(listing._id, 'rejected')} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">Reject</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold mb-4">All Listings ({otherListings.length})</h2>
          <div className="card overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crop</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Farmer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y">
                {otherListings.map((listing) => (
                  <tr key={listing._id}>
                    <td className="px-6 py-4 font-medium">{listing.crop}</td>
                    <td className="px-6 py-4">{listing.farmer?.name}</td>
                    <td className="px-6 py-4">{listing.quantity} {listing.unit}</td>
                    <td className="px-6 py-4">₹{listing.expectedPrice}</td>
                    <td className="px-6 py-4">{listing.location}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs ${listing.status === 'approved' ? 'bg-green-100 text-green-800' : listing.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                        {listing.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageCropListings;
