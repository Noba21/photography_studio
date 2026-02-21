import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.js';
import Spinner from '../components/common/Spinner.jsx';
import Alert from '../components/common/Alert.jsx';

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axiosInstance
      .get('/packages')
      .then((res) => {
        if (res.data.success) setPackages(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load packages.'))
      .finally(() => setLoading(false));
  }, []);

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
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Pricing Packages</h1>
      <p className="text-slate-600 mb-8">Choose the package that fits your event.</p>
      {packages.length === 0 ? (
        <p className="text-slate-600">No packages available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-xl font-bold text-slate-800">{pkg.name}</h2>
              <p className="mt-2 text-2xl font-semibold text-slate-700">
                ${Number(pkg.price).toFixed(2)}
              </p>
              {pkg.description && (
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">{pkg.description}</p>
              )}
              <Link
                to="/booking"
                state={{ packageId: pkg.id }}
                className="mt-4 inline-block px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition text-sm font-medium"
              >
                Book this package
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
