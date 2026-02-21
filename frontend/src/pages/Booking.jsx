import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance.js';
import Spinner from '../components/common/Spinner.jsx';
import Alert from '../components/common/Alert.jsx';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export default function Booking() {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();
  const preselectedPackageId = location.state?.packageId;

  const [packages, setPackages] = useState([]);
  const [loadingPackages, setLoadingPackages] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    package_id: preselectedPackageId || '',
    event_date: '',
  });

  useEffect(() => {
    axiosInstance
      .get('/packages')
      .then((res) => {
        if (res.data.success) setPackages(res.data.data || []);
      })
      .catch(() => setPackages([]))
      .finally(() => setLoadingPackages(false));
  }, []);

  useEffect(() => {
    if (preselectedPackageId) setForm((f) => ({ ...f, package_id: preselectedPackageId }));
  }, [preselectedPackageId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSubmitLoading(true);
    try {
      const res = await axiosInstance.post('/bookings', form);
      if (res.data.success) {
        setMessage({ type: 'success', text: 'Booking request sent. We will confirm shortly.' });
        setForm({ name: '', phone: '', package_id: '', event_date: '' });
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to submit booking.',
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loadingPackages) return <Spinner />;

  if (loading) return <Spinner />;
  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-xl">
        <Alert type="info">
          Please <Link className="underline font-medium" to="/login" state={{ from: '/booking' }}>log in</Link> to book a
          session.
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-xl">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Book a Session</h1>
      {message && (
        <Alert type={message.type} onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
          />
        </div>
        <div>
          <label htmlFor="package_id" className="block text-sm font-medium text-slate-700 mb-1">
            Package *
          </label>
          <select
            id="package_id"
            name="package_id"
            required
            value={form.package_id}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
          >
            <option value="">Select a package</option>
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} – ${Number(p.price).toFixed(2)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="event_date" className="block text-sm font-medium text-slate-700 mb-1">
            Event date *
          </label>
          <input
            id="event_date"
            name="event_date"
            type="date"
            required
            value={form.event_date}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
          />
        </div>
        <button
          type="submit"
          disabled={submitLoading}
          className="w-full py-3 bg-slate-800 text-white font-semibold rounded-lg hover:bg-slate-700 disabled:opacity-50 transition"
        >
          {submitLoading ? 'Sending...' : 'Submit booking'}
        </button>
      </form>
    </div>
  );
}
