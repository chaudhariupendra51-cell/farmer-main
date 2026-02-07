import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ManageFarmers = () => {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      const response = await api.get('/admin/farmers');
      setFarmers(response.data.farmers);
    } catch (error) {
      console.error('Error fetching farmers:', error);
      alert('Failed to fetch farmers');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (farmerId, newStatus) => {
    try {
      await api.patch(`/admin/farmers/${farmerId}/status`, {
        status: newStatus,
      });
      alert('Status updated successfully');
      fetchFarmers();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const handleEdit = (farmer) => {
    setEditingId(farmer._id);
    setEditData({
      name: farmer.name,
      location: farmer.location,
      crops: farmer.crops.join(', '),
    });
  };

  const handleSave = async (farmerId) => {
    try {
      const cropsArray = editData.crops
        .split(',')
        .map((crop) => crop.trim())
        .filter((crop) => crop !== '');

      await api.put(`/admin/farmers/${farmerId}`, {
        name: editData.name,
        location: editData.location,
        crops: cropsArray,
      });
      alert('Farmer updated successfully');
      setEditingId(null);
      fetchFarmers();
    } catch (error) {
      console.error('Error updating farmer:', error);
      alert('Failed to update farmer');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      suspended: 'bg-red-100 text-red-800',
    };
    return colors[status] || colors.active;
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
          <h1 className="text-3xl font-bold text-gray-900">Manage Farmers</h1>
          <p className="text-gray-600 mt-2">
            Total Farmers: {farmers.length}
          </p>
        </div>

        <div className="card overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mobile
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Crops
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Language
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {farmers.map((farmer) => (
                <tr key={farmer._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === farmer._id ? (
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                        className="input-field py-1"
                      />
                    ) : (
                      <div className="text-sm font-medium text-gray-900">
                        {farmer.name}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {farmer.mobile}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === farmer._id ? (
                      <input
                        type="text"
                        value={editData.location}
                        onChange={(e) =>
                          setEditData({ ...editData, location: e.target.value })
                        }
                        className="input-field py-1"
                      />
                    ) : (
                      <div className="text-sm text-gray-600">
                        {farmer.location}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === farmer._id ? (
                      <input
                        type="text"
                        value={editData.crops}
                        onChange={(e) =>
                          setEditData({ ...editData, crops: e.target.value })
                        }
                        className="input-field py-1"
                        placeholder="Comma separated"
                      />
                    ) : (
                      <div className="text-sm text-gray-600">
                        {farmer.crops.join(', ') || 'None'}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {farmer.preferredLanguage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={farmer.status}
                      onChange={(e) =>
                        handleStatusChange(farmer._id, e.target.value)
                      }
                      className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                        farmer.status
                      )}`}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {editingId === farmer._id ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSave(farmer._id)}
                          className="text-green-600 hover:text-green-900"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEdit(farmer)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        Edit
                      </button>
                    )}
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

export default ManageFarmers;
