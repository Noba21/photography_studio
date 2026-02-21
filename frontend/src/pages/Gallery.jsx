import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance.js';
import Spinner from '../components/common/Spinner.jsx';
import Alert from '../components/common/Alert.jsx';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axiosInstance
      .get('/gallery')
      .then((res) => {
        if (res.data.success) setPhotos(res.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load gallery.'))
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
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Gallery</h1>
      {photos.length === 0 ? (
        <p className="text-slate-600">No photos yet. Check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <article key={photo.id} className="rounded-lg overflow-hidden shadow-md bg-white">
              <div className="aspect-[4/3] bg-slate-200 overflow-hidden">
                <img
                  src={photo.image_url}
                  alt={photo.title || 'Gallery photo'}
                  className="w-full h-full object-cover"
                />
              </div>
              {photo.title && (
                <div className="p-3">
                  <h2 className="font-medium text-slate-800">{photo.title}</h2>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
