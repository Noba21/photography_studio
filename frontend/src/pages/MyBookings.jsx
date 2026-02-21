import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance.js';
import Spinner from '../components/common/Spinner.jsx';
import Alert from '../components/common/Alert.jsx';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const load = () => {
    setLoading(true);
    axiosInstance
      .get('/bookings/my')
      .then((res) => {
        if (res.data.success) setBookings(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load booking history.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    setMessage(null);
    try {
      const res = await axiosInstance.delete(`/bookings/${id}`);
      if (res.data.success) {
        setMessage({ type: 'success', text: res.data.message || 'Booking cancelled.' });
        load();
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to cancel booking.',
      });
    }
  };

  if (loading) return <Spinner />;
  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert type="error">{error}</Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">My Bookings</h1>
      {message && (
        <Alert type={message.type} onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}
      {bookings.length === 0 ? (
        <p className="text-slate-600">No bookings yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100">
              <tr>
                <th className="text-left p-3 font-semibold text-slate-800">Package</th>
                <th className="text-left p-3 font-semibold text-slate-800">Event date</th>
                <th className="text-left p-3 font-semibold text-slate-800">Status</th>
                <th className="text-left p-3 font-semibold text-slate-800">Created</th>
                <th className="text-right p-3 font-semibold text-slate-800">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="p-3 text-slate-800">
                    <div className="font-medium">{b.package_name || '—'}</div>
                    {b.package_price != null && (
                      <div className="text-sm text-slate-600">${Number(b.package_price).toFixed(2)}</div>
                    )}
                  </td>
                  <td className="p-3 text-slate-700">{b.event_date}</td>
                  <td className="p-3">
                    <span
                      className={`inline-flex px-2 py-1 rounded text-sm font-medium ${
                        b.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : b.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600 text-sm">{new Date(b.created_at).toLocaleDateString()}</td>
                  <td className="p-3 text-right">
                    {b.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => cancelBooking(b.id)}
                        className="text-sm text-red-600 hover:text-red-800 underline"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

