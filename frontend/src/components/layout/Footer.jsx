export default function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-300 py-6 mt-auto">
      <div className="container mx-auto px-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Photography Studio. All rights reserved.
      </div>
    </footer>
  );
}
