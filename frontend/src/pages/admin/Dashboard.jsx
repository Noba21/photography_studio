import { Link } from 'react-router-dom';

export default function Dashboard() {
  const links = [
    { to: '/admin/gallery', label: 'Manage Gallery', desc: 'Add, edit, or remove gallery photos.' },
    { to: '/admin/packages', label: 'Manage Packages', desc: 'Create and update pricing packages.' },
    { to: '/admin/bookings', label: 'Manage Bookings', desc: 'View and update booking statuses.' },
    { to: '/admin/users', label: 'Manage Users', desc: 'View users and adjust roles.' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {links.map(({ to, label, desc }) => (
          <Link
            key={to}
            to={to}
            className="block p-6 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-slate-300 transition"
          >
            <h2 className="text-xl font-semibold text-slate-800">{label}</h2>
            <p className="mt-2 text-slate-600 text-sm">{desc}</p>
            <span className="inline-block mt-3 text-slate-700 font-medium text-sm hover:underline">
              Open →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
