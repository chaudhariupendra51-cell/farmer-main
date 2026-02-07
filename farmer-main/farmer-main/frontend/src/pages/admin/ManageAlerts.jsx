import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ManageAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    region: '',
    alertType: 'weather',
    severity: 'medium',
    title: { en: '' },
    description: { en: '' },
    affectedCrops: '',
    validFrom: '',
    validUntil: '',
  });

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await api.get('/admin/alerts');
      setAlerts(response.data.alerts);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const cropsArray = formData.affectedCrops
        .split(',')
        .map((crop) => crop.trim())
        .filter((crop) => crop !== '');

      const submitData = {
        ...formData,
        affectedCrops: cropsArray,
      };

      if (editingId) {
        await api.put(`/admin/alerts/${editingId}`, submitData);
        alert('Alert updated successfully');
      } else {
        await api.post('/admin/alerts', submitData);
        alert('Alert created successfully');
      }
      resetForm();
      fetchAlerts();
    } catch (error) {
      console.error('Error saving alert:', error);
      alert('Failed to save alert');
    }
  };

  const handleEdit = (alert) => {
    setEditingId(alert._id);
    setFormData({
      region: alert.region,
      alertType: alert.alertType,
      severity: alert.severity,
      title: alert.title,
      description: alert.description,
      affectedCrops: alert.affectedCrops?.join(', ') || '',
      validFrom: alert.validFrom?.split('T')[0],
      validUntil: alert.validUntil?.split('T')[0],
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this alert?')) {
      try {
        await api.delete(`/admin/alerts/${id}`);
        alert('Alert deleted successfully');
        fetchAlerts();
      } catch (error) {
        console.error('Error deleting alert:', error);
        alert('Failed to delete alert');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      region: '',
      alertType: 'weather',
      severity: 'medium',
      title: { en: '' },
      description: { en: '' },
      affectedCrops: '',
      validFrom: '',
      validUntil: '',
    });
    setShowForm(false);
    setEditingId(null);
  };

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'bg-blue-100 text-blue-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      critical: 'bg-red-100 text-red-800',
    };
    return colors[severity] || colors.medium;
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
            <h1 className="text-3xl font-bold text-gray-900">Weather & Pest Alerts</h1>
            <p className="text-gray-600 mt-2">Total: {alerts.length}</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? 'Cancel' : '+ Create Alert'}
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingId ? 'Edit Alert' : 'Create New Alert'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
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
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alert Type
                  </label>
                  <select
                    value={formData.alertType}
                    onChange={(e) =>
                      setFormData({ ...formData, alertType: e.target.value })
                    }
                    className="input-field"
                  >
                    <option value="weather">Weather</option>
                    <option value="pest">Pest</option>
                    <option value="disease">Disease</option>
                    <option value="general">General</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Severity
                  </label>
                  <select
                    value={formData.severity}
                    onChange={(e) =>
                      setFormData({ ...formData, severity: e.target.value })
                    }
                    className="input-field"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Affected Crops (comma separated)
                  </label>
                  <input
                    type="text"
                    value={formData.affectedCrops}
                    onChange={(e) =>
                      setFormData({ ...formData, affectedCrops: e.target.value })
                    }
                    className="input-field"
                    placeholder="e.g., Rice, Wheat"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alert Title (English)
                </label>
                <input
                  type="text"
                  value={formData.title.en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: { ...formData.title, en: e.target.value },
                    })
                  }
                  required
                  className="input-field"
                  placeholder="Enter alert title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (English)
                </label>
                <textarea
                  value={formData.description.en}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: { ...formData.description, en: e.target.value },
                    })
                  }
                  required
                  rows={4}
                  className="input-field"
                  placeholder="Enter alert description..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valid From
                  </label>
                  <input
                    type="date"
                    value={formData.validFrom}
                    onChange={(e) =>
                      setFormData({ ...formData, validFrom: e.target.value })
                    }
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valid Until
                  </label>
                  <input
                    type="date"
                    value={formData.validUntil}
                    onChange={(e) =>
                      setFormData({ ...formData, validUntil: e.target.value })
                    }
                    required
                    className="input-field"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary">
                  {editingId ? 'Update Alert' : 'Create Alert'}
                </button>
                <button type="button" onClick={resetForm} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid gap-6">
          {alerts.map((alert) => (
            <div key={alert._id} className="card border-l-4 border-orange-500">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                      {alert.title.en}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {alert.alertType}
                    </span>
                  </div>
                  <p className="text-gray-600">{alert.region}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(alert)}
                    className="text-primary-600 hover:text-primary-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(alert._id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <p className="text-gray-700 mb-3">{alert.description.en}</p>

              {alert.affectedCrops && alert.affectedCrops.length > 0 && (
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Affected Crops:</strong> {alert.affectedCrops.join(', ')}
                </p>
              )}

              <p className="text-sm text-gray-500">
                Valid: {new Date(alert.validFrom).toLocaleDateString()} -{' '}
                {new Date(alert.validUntil).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ManageAlerts;
