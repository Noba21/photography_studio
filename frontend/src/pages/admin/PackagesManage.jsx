import { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance.js';
import Spinner from '../../components/common/Spinner.jsx';
import Alert from '../../components/common/Alert.jsx';

export default function PackagesManage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchPackages = () => {
    setLoading(true);
    axiosInstance
      .get('/packages')
      .then((res) => {
        if (res.data.success) setPackages(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load packages.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => fetchPackages(), []);

  const openAdd = () => {
    setEditingId(null);
    setShowForm(true);
    setForm({ name: '', price: '', description: '' });
  };
  const openEdit = (pkg) => {
    setEditingId(pkg.id);
    setShowForm(true);
    setForm({
      name: pkg.name || '',
      price: pkg.price != null ? String(pkg.price) : '',
      description: pkg.description || '',
    });
  };
  const cancelForm = () => {
    setEditingId(null);
    setShowForm(false);
    setForm({ name: '', price: '', description: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      const payload = { name: form.name.trim(), price: Number(form.price), description: form.description.trim() || null };
      if (editingId) {
        await axiosInstance.put(`/packages/${editingId}`, payload);
        setMessage({ type: 'success', text: 'Package updated.' });
      } else {
        await axiosInstance.post('/packages', payload);
        setMessage({ type: 'success', text: 'Package created.' });
      }
      setShowForm(false);
      cancelForm();
      fetchPackages();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Request failed.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    setMessage(null);
    try {
      await axiosInstance.delete(`/packages/${id}`);
      setMessage({ type: 'success', text: 'Package deleted.' });
      fetchPackages();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Delete failed.' });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Manage Packages</h1>
      {error && <Alert type="error">{error}</Alert>}
      {message && (
        <Alert type={message.type} onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      <div className="mb-6">
        <button
          type="button"
          onClick={openAdd}
          className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
        >
          Add package
        </button>
      </div>

      {(showForm || editingId) && (
        <form onSubmit={handleSubmit} className="mb-8 p-4 bg-slate-50 rounded-lg border border-slate-200 max-w-lg">
          <h2 className="font-semibold text-slate-800 mb-3">{editingId ? 'Edit package' : 'New package'}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Price *</label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={3}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className="px-4 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 disabled:opacity-50">
                {submitting ? 'Saving...' : 'Save'}
              </button>
              <button type="button" onClick={cancelForm} className="px-4 py-2 border border-slate-300 rounded hover:bg-slate-100">
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border border-slate-200 rounded-lg overflow-hidden">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-3 font-semibold text-slate-800">Name</th>
              <th className="text-left p-3 font-semibold text-slate-800">Price</th>
              <th className="text-left p-3 font-semibold text-slate-800">Description</th>
              <th className="text-right p-3 font-semibold text-slate-800">Actions</th>
            </tr>
          </thead>
          <tbody>
            {packages.map((pkg) => (
              <tr key={pkg.id} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="p-3 text-slate-800">{pkg.name}</td>
                <td className="p-3 text-slate-700">${Number(pkg.price).toFixed(2)}</td>
                <td className="p-3 text-slate-600 text-sm max-w-xs truncate">{pkg.description || '—'}</td>
                <td className="p-3 text-right">
                  <button type="button" onClick={() => openEdit(pkg)} className="text-slate-600 hover:text-slate-800 underline text-sm mr-2">
                    Edit
                  </button>
                  <button type="button" onClick={() => handleDelete(pkg.id)} className="text-red-600 hover:text-red-800 underline text-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {packages.length === 0 && !error && <p className="text-slate-600 mt-4">No packages yet. Add one above.</p>}
    </div>
  );
}
