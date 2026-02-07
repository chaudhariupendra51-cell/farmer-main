import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ManageAdvisories = () => {
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    crop: '',
    region: '',
    season: 'all',
    sowingAdvice: { en: '' },
    fertilizerAdvice: { en: '' },
    pestControlAdvice: { en: '' },
  });

  useEffect(() => {
    fetchAdvisories();
  }, []);

  const fetchAdvisories = async () => {
    try {
      const response = await api.get('/admin/advisories');
      setAdvisories(response.data.advisories);
    } catch (error) {
      console.error('Error fetching advisories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/admin/advisories/${editingId}`, formData);
        alert('Advisory updated successfully');
      } else {
        await api.post('/admin/advisories', formData);
        alert('Advisory created successfully');
      }
      resetForm();
      fetchAdvisories();
    } catch (error) {
      console.error('Error saving advisory:', error);
      alert('Failed to save advisory');
    }
  };

  const handleEdit = (advisory) => {
    setEditingId(advisory._id);
    setFormData({
      crop: advisory.crop,
      region: advisory.region,
      season: advisory.season,
      sowingAdvice: advisory.sowingAdvice,
      fertilizerAdvice: advisory.fertilizerAdvice,
      pestControlAdvice: advisory.pestControlAdvice,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this advisory?')) {
      try {
        await api.delete(`/admin/advisories/${id}`);
        alert('Advisory deleted successfully');
        fetchAdvisories();
      } catch (error) {
        console.error('Error deleting advisory:', error);
        alert('Failed to delete advisory');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      crop: '',
      region: '',
      season: 'all',
      sowingAdvice: { en: '' },
      fertilizerAdvice: { en: '' },
      pestControlAdvice: { en: '' },
    });
    setShowForm(false);
    setEditingId(null);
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
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Crop Advisories</h1>
            <p className="text-gray-600 mt-2">Total: {advisories.length}</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? 'Cancel' : '+ Create Advisory'}
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingId ? 'Edit Advisory' : 'Create New Advisory'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Crop Name
                  </label>
                  <input
                    type="text"
                    value={formData.crop}
                    onChange={(e) =>
                      setFormData({ ...formData, crop: e.target.value })
                    }
                    required
                    className="input-field"
                    placeholder="e.g., Rice, Wheat"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Region
                  </label>
                  <input
                    type="text"
                    value={formData.region}
                    onChange={(e) =>
                      setFormData({ ...formData, region: e.target.value })
                    }
                    required
                    className="input-field"
                    placeholder="e.g., Mumbai, Delhi"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Season
                </label>
                <select
                  value={formData.season}
                  onChange={(e) =>
                    setFormData({ ...formData, season: e.target.value })
                  }
                  className="input-field"
                >
                  <option value="all">All Seasons</option>
                  <option value="kharif">Kharif</option>
                  <option value="rabi">Rabi</option>
                  <option value="zaid">Zaid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sowing Advice (English)
                </label>
                <textarea
                  value={formData.sowingAdvice.en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sowingAdvice: { ...formData.sowingAdvice, en: e.target.value },
                    })
                  }
                  required
                  rows={3}
                  className="input-field"
                  placeholder="Enter sowing advice..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fertilizer Advice (English)
                </label>
                <textarea
                  value={formData.fertilizerAdvice.en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      fertilizerAdvice: {
                        ...formData.fertilizerAdvice,
                        en: e.target.value,
                      },
                    })
                  }
                  required
                  rows={3}
                  className="input-field"
                  placeholder="Enter fertilizer advice..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pest Control Advice (English)
                </label>
                <textarea
                  value={formData.pestControlAdvice.en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      pestControlAdvice: {
                        ...formData.pestControlAdvice,
                        en: e.target.value,
                      },
                    })
                  }
                  required
                  rows={3}
                  className="input-field"
                  placeholder="Enter pest control advice..."
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary">
                  {editingId ? 'Update Advisory' : 'Create Advisory'}
                </button>
                <button type="button" onClick={resetForm} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid gap-6">
          {advisories.map((advisory) => (
            <div key={advisory._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {advisory.crop}
                  </h3>
                  <p className="text-gray-600">
                    {advisory.region} • {advisory.season}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(advisory)}
                    className="text-primary-600 hover:text-primary-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(advisory._id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Sowing Advice:
                  </h4>
                  <p className="text-gray-700">{advisory.sowingAdvice.en}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Fertilizer Advice:
                  </h4>
                  <p className="text-gray-700">{advisory.fertilizerAdvice.en}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Pest Control Advice:
                  </h4>
                  <p className="text-gray-700">{advisory.pestControlAdvice.en}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ManageAdvisories;
