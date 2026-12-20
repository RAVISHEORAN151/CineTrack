function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-100 shadow-xl">
      {message}
    </div>
  );
}

export default Toast;