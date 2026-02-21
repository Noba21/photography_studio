export default function Spinner({ className = '' }) {
  return (
    <div className={`flex justify-center items-center p-8 ${className}`}>
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700" aria-hidden />
    </div>
  );
}
