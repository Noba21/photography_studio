import { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance.js';
import Spinner from '../../components/common/Spinner.jsx';
import Alert from '../../components/common/Alert.jsx';

const STATUS_OPTIONS = ['pending', 'approved', 'rejected'];

export default function BookingsManage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchBookings = () => {
    setLoading(true);
    const url = statusFilter ? `/bookings?status=${statusFilter}` : '/bookings';
    axiosInstance
      .get(url)
      .then((res) => {
        if (res.data.success) setBookings(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load bookings.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => fetchBookings(), [statusFilter]);

  const updateStatus = async (id, newStatus) => {
    setMessage(null);
    try {
      await axiosInstance.patch(`/bookings/${id}`, { status: newStatus });
      setMessage({ type: 'success', text: 'Booking updated.' });
      fetchBookings();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Update failed.' });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Manage Bookings</h1>
      {error && <Alert type="error">{error}</Alert>}
      {message && (
        <Alert type={message.type} onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      <div className="mb-4 flex items-center gap-4 flex-wrap">
        <label className="text-sm font-medium text-slate-700">Filter by status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2"
        >
          <option value="">All</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-slate-200 rounded-lg overflow-hidden">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-3 font-semibold text-slate-800">Name</th>
              <th className="text-left p-3 font-semibold text-slate-800">Email</th>
              <th className="text-left p-3 font-semibold text-slate-800">Phone</th>
              <th className="text-left p-3 font-semibold text-slate-800">Package</th>
              <th className="text-left p-3 font-semibold text-slate-800">Event date</th>
              <th className="text-left p-3 font-semibold text-slate-800">Status</th>
              <th className="text-left p-3 font-semibold text-slate-800">Created</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="p-3 text-slate-800">{b.name}</td>
                <td className="p-3 text-slate-700">{b.email}</td>
                <td className="p-3 text-slate-700">{b.phone || '—'}</td>
                <td className="p-3 text-slate-700">{b.package_name || '—'}</td>
                <td className="p-3 text-slate-700">{b.event_date}</td>
                <td className="p-3">
                  <select
                    value={b.status}
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    className={`border rounded px-2 py-1 text-sm ${
                      b.status === 'approved'
                        ? 'border-green-500 text-green-700'
                        : b.status === 'rejected'
                        ? 'border-red-500 text-red-700'
                        : 'border-slate-300 text-slate-700'
                    }`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-slate-600 text-sm">{new Date(b.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {bookings.length === 0 && !error && <p className="text-slate-600 mt-4">No bookings found.</p>}
    </div>
  );
}
