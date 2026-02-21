import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <section className="bg-slate-800 text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Capture Your Moments</h1>
          <p className="text-lg text-slate-300 mb-8">
            Professional photography for weddings, events, and portraits. Quality you can trust.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/gallery"
              className="inline-block px-6 py-3 bg-white text-slate-800 font-semibold rounded-lg hover:bg-slate-100 transition"
            >
              View Gallery
            </Link>
            <Link
              to="/booking"
              className="inline-block px-6 py-3 border-2 border-white font-semibold rounded-lg hover:bg-white/10 transition"
            >
              Book a Session
            </Link>
            <Link
              to="/packages"
              className="inline-block px-6 py-3 border-2 border-white font-semibold rounded-lg hover:bg-white/10 transition"
            >
              See Packages
            </Link>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Why Choose Us</h2>
        <p className="text-slate-600 leading-relaxed">
          We offer tailored packages for every occasion. From intimate portraits to large events,
          our team delivers stunning results with a personal touch. Browse our gallery, compare
          packages, and book your session online.
        </p>
        <div className="mt-8 grid sm:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-slate-100">
            <h3 className="font-semibold text-slate-800">Gallery</h3>
            <p className="text-sm text-slate-600 mt-1">See our latest work and styles.</p>
            <Link to="/gallery" className="text-slate-700 font-medium text-sm hover:underline mt-2 inline-block">
              View →
            </Link>
          </div>
          <div className="p-4 rounded-lg bg-slate-100">
            <h3 className="font-semibold text-slate-800">Packages</h3>
            <p className="text-sm text-slate-600 mt-1">Clear pricing for every need.</p>
            <Link to="/packages" className="text-slate-700 font-medium text-sm hover:underline mt-2 inline-block">
              Compare →
            </Link>
          </div>
          <div className="p-4 rounded-lg bg-slate-100">
            <h3 className="font-semibold text-slate-800">Book Now</h3>
            <p className="text-sm text-slate-600 mt-1">Select a package and pick your date.</p>
            <Link to="/booking" className="text-slate-700 font-medium text-sm hover:underline mt-2 inline-block">
              Book →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
