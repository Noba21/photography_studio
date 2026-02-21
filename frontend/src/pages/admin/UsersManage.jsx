import { useEffect, useState } from 'react';
import axiosInstance from '../../api/axiosInstance.js';
import Spinner from '../../components/common/Spinner.jsx';
import Alert from '../../components/common/Alert.jsx';

const ROLES = ['admin', 'client'];

export default function UsersManage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const load = () => {
    setLoading(true);
    axiosInstance
      .get('/users')
      .then((res) => {
        if (res.data.success) setUsers(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load users.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    setMessage(null);
    try {
      const res = await axiosInstance.patch(`/users/${id}/role`, { role });
      if (res.data.success) {
        setMessage({ type: 'success', text: 'Role updated.' });
        load();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update role.' });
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
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Manage Users</h1>
      {message && (
        <Alert type={message.type} onDismiss={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border border-slate-200 rounded-lg overflow-hidden">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-3 font-semibold text-slate-800">Email</th>
              <th className="text-left p-3 font-semibold text-slate-800">Role</th>
              <th className="text-left p-3 font-semibold text-slate-800">Created</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="p-3 text-slate-800">{u.email}</td>
                <td className="p-3">
                  <select
                    value={u.role}
                    onChange={(e) => changeRole(u.id, e.target.value)}
                    className="border border-slate-300 rounded px-2 py-1 text-sm"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-slate-600 text-sm">
                  {u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

