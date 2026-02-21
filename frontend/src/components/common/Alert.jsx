export default function Alert({ type = 'info', children, onDismiss }) {
  const styles = {
    success: 'bg-green-100 border-green-400 text-green-800',
    error: 'bg-red-100 border-red-400 text-red-800',
    info: 'bg-blue-100 border-blue-400 text-blue-800',
  };
  return (
    <div className={`border px-4 py-3 rounded ${styles[type]} flex items-center justify-between gap-4`}>
      <span>{children}</span>
      {onDismiss && (
        <button type="button" onClick={onDismiss} className="font-bold hover:opacity-80" aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
}
