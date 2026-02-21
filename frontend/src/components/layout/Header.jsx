import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout, role } = useAuth();
  const isAdmin = location.pathname.startsWith('/admin');

  const handleLogout = () => {
    logout();
    navigate(isAdmin ? '/admin/login' : '/');
  };

  return (
    <header className="bg-slate-900 text-white shadow">
      <nav className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to={isAdmin ? '/admin/dashboard' : '/'} className="text-xl font-semibold">
          Photography Studio
        </Link>
        <ul className="flex flex-wrap items-center gap-6">
          {!isAdmin ? (
            <>
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/gallery" className="hover:underline">Gallery</Link></li>
              <li><Link to="/packages" className="hover:underline">Packages</Link></li>
              <li><Link to="/booking" className="hover:underline">Booking</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
              {!isAuthenticated ? (
                <>
                  <li><Link to="/login" className="text-slate-300 hover:text-white">Login</Link></li>
                  <li><Link to="/register" className="text-slate-300 hover:text-white">Register</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/account/bookings" className="text-slate-300 hover:text-white">My Bookings</Link></li>
                  <li><Link to="/account/profile" className="text-slate-300 hover:text-white">Profile</Link></li>
                  <li>
                    <button type="button" onClick={handleLogout} className="text-slate-300 hover:text-white">
                      Logout
                    </button>
                  </li>
                </>
              )}
              <li>
                <Link to="/admin/login" className="text-slate-300 hover:text-white">Admin</Link>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/admin/dashboard" className="hover:underline">Dashboard</Link></li>
              <li><Link to="/admin/gallery" className="hover:underline">Gallery</Link></li>
              <li><Link to="/admin/packages" className="hover:underline">Packages</Link></li>
              <li><Link to="/admin/bookings" className="hover:underline">Bookings</Link></li>
              <li><Link to="/" className="text-slate-300 hover:text-white">Site</Link></li>
              {isAuthenticated && role === 'admin' && (
                <li>
                  <button type="button" onClick={handleLogout} className="text-slate-300 hover:text-white">
                    Logout
                  </button>
                </li>
              )}
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
