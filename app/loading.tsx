export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 text-white">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-cyan-400/80 border-t-transparent" />
    </div>
  );
}
