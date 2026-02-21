/**
 * App routes: public pages + protected /admin/* (redirect to /admin/login if not authenticated).
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

import Layout from '../components/layout/Layout.jsx';
import Home from '../pages/Home.jsx';
import Gallery from '../pages/Gallery.jsx';
import Packages from '../pages/Packages.jsx';
import Booking from '../pages/Booking.jsx';
import Contact from '../pages/Contact.jsx';
import AdminLogin from '../pages/AdminLogin.jsx';
import ClientLogin from '../pages/ClientLogin.jsx';
import ClientRegister from '../pages/ClientRegister.jsx';
import MyBookings from '../pages/MyBookings.jsx';
import Profile from '../pages/Profile.jsx';
import Dashboard from '../pages/admin/Dashboard.jsx';
import GalleryManage from '../pages/admin/GalleryManage.jsx';
import PackagesManage from '../pages/admin/PackagesManage.jsx';
import BookingsManage from '../pages/admin/BookingsManage.jsx';
import UsersManage from '../pages/admin/UsersManage.jsx';

function ProtectedRoute({ children, redirectTo = '/login' }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="packages" element={<Packages />} />
          <Route path="booking" element={<Booking />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<ClientLogin />} />
          <Route path="register" element={<ClientRegister />} />
          <Route
            path="account/bookings"
            element={
              <ProtectedRoute redirectTo="/login">
                <MyBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="account/profile"
            element={
              <ProtectedRoute redirectTo="/login">
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute redirectTo="/admin/login">
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="gallery" element={<GalleryManage />} />
          <Route path="packages" element={<PackagesManage />} />
          <Route path="bookings" element={<BookingsManage />} />
          <Route path="users" element={<UsersManage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
