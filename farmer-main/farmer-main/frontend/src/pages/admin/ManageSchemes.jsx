import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../config/api';

const ManageSchemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: { en: '' },
    description: { en: '' },
    eligibility: { en: '' },
    benefits: { en: '' },
    applicationSteps: { en: '' },
    schemeType: 'subsidy',
    departmentName: '',
    applicationLink: '',
  });

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      const response = await api.get('/admin/schemes');
      setSchemes(response.data.schemes);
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
        await api.put(`/admin/schemes/${editingId}`, formData);
        alert('Scheme updated');
      } else {
        await api.post('/admin/schemes', formData);
        alert('Scheme created');
      }
      resetForm();
      fetchSchemes();
    } catch (error) {
      alert('Failed to save');
    }
  };

  const handleEdit = (scheme) => {
    setEditingId(scheme._id);
    setFormData({
      name: scheme.name,
      description: scheme.description,
      eligibility: scheme.eligibility,
      benefits: scheme.benefits,
      applicationSteps: scheme.applicationSteps,
      schemeType: scheme.schemeType,
      departmentName: scheme.departmentName || '',
      applicationLink: scheme.applicationLink || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this scheme?')) {
      try {
        await api.delete(`/admin/schemes/${id}`);
        alert('Deleted');
        fetchSchemes();
      } catch (error) {
        alert('Failed');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: { en: '' },
      description: { en: '' },
      eligibility: { en: '' },
      benefits: { en: '' },
      applicationSteps: { en: '' },
      schemeType: 'subsidy',
      departmentName: '',
      applicationLink: '',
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
          <h1 className="text-3xl font-bold">Government Schemes ({schemes.length})</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">{showForm ? 'Cancel' : '+ Add Scheme'}</button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Scheme Name (English)</label>
                <input type="text" value={formData.name.en} onChange={(e) => setFormData({ ...formData, name: { ...formData.name, en: e.target.value } })} required className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description (English)</label>
                <textarea value={formData.description.en} onChange={(e) => setFormData({ ...formData, description: { ...formData.description, en: e.target.value } })} required rows={3} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Eligibility (English)</label>
                <textarea value={formData.eligibility.en} onChange={(e) => setFormData({ ...formData, eligibility: { ...formData.eligibility, en: e.target.value } })} required rows={2} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Benefits (English)</label>
                <textarea value={formData.benefits.en} onChange={(e) => setFormData({ ...formData, benefits: { ...formData.benefits, en: e.target.value } })} required rows={2} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Application Steps (English)</label>
                <textarea value={formData.applicationSteps.en} onChange={(e) => setFormData({ ...formData, applicationSteps: { ...formData.applicationSteps, en: e.target.value } })} required rows={3} className="input-field" />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Scheme Type</label>
                  <select value={formData.schemeType} onChange={(e) => setFormData({ ...formData, schemeType: e.target.value })} className="input-field">
                    <option value="subsidy">Subsidy</option>
                    <option value="loan">Loan</option>
                    <option value="insurance">Insurance</option>
                    <option value="training">Training</option>
                    <option value="equipment">Equipment</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Department</label>
                  <input type="text" value={formData.departmentName} onChange={(e) => setFormData({ ...formData, departmentName: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Application Link</label>
                  <input type="url" value={formData.applicationLink} onChange={(e) => setFormData({ ...formData, applicationLink: e.target.value })} className="input-field" />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Create'}</button>
                <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="grid gap-6">
          {schemes.map((scheme) => (
            <div key={scheme._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1">{scheme.name.en}</h3>
                  <span className="px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs">{scheme.schemeType}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(scheme)} className="text-primary-600">Edit</button>
                  <button onClick={() => handleDelete(scheme._id)} className="text-red-600">Delete</button>
                </div>
              </div>
              <p className="text-gray-700 mb-3">{scheme.description.en}</p>
              <div className="space-y-2 text-sm">
                <p><strong>Eligibility:</strong> {scheme.eligibility.en}</p>
                <p><strong>Benefits:</strong> {scheme.benefits.en}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ManageSchemes;
