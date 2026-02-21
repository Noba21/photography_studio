import { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance.js';
import Spinner from '../../components/common/Spinner.jsx';
import Alert from '../../components/common/Alert.jsx';

export default function GalleryManage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ title: '', image_url: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchPhotos = () => {
    setLoading(true);
    axiosInstance
      .get('/gallery')
      .then((res) => {
        if (res.data.success) setPhotos(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load gallery.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => fetchPhotos(), []);

  const openAdd = () => {
    setEditingId(null);
    setShowForm(true);
    setForm({ title: '', image_url: '' });
  };
  const openEdit = (photo) => {
    setEditingId(photo.id);
    setShowForm(true);
    setForm({ title: photo.title || '', image_url: photo.image_url || '' });
  };
  const cancelForm = () => {
    setEditingId(null);
    setShowForm(false);
    setForm({ title: '', image_url: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      if (editingId) {
        await axiosInstance.put(`/gallery/${editingId}`, form);
        setMessage({ type: 'success', text: 'Photo updated.' });
      } else {
        await axiosInstance.post('/gallery', form);
        setMessage({ type: 'success', text: 'Photo added.' });
      }
      setShowForm(false);
      cancelForm();
      fetchPhotos();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Request failed.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this photo?')) return;
    setMessage(null);
    try {
      await axiosInstance.delete(`/gallery/${id}`);
      setMessage({ type: 'success', text: 'Photo deleted.' });
      fetchPhotos();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Delete failed.' });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Manage Gallery</h1>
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
          Add photo
        </button>
      </div>

      {(showForm || editingId) && (
        <form onSubmit={handleSubmit} className="mb-8 p-4 bg-slate-50 rounded-lg border border-slate-200 max-w-lg">
          <h2 className="font-semibold text-slate-800 mb-3">{editingId ? 'Edit photo' : 'New photo'}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full border border-slate-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Image URL *</label>
              <input
                type="url"
                required
                value={form.image_url}
                onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <div key={photo.id} className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="aspect-[4/3] bg-slate-200">
              <img src={photo.image_url} alt={photo.title || ''} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <span className="font-medium text-slate-800 truncate">{photo.title || 'Untitled'}</span>
              <div className="flex gap-2 shrink-0">
                <button type="button" onClick={() => openEdit(photo)} className="text-sm text-slate-600 hover:text-slate-800 underline">
                  Edit
                </button>
                <button type="button" onClick={() => handleDelete(photo.id)} className="text-sm text-red-600 hover:text-red-800 underline">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {photos.length === 0 && !error && <p className="text-slate-600">No photos yet. Add one above.</p>}
    </div>
  );
}
