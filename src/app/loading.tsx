export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full shadow-neu-ext flex items-center justify-center animate-pulse">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-neu-accent/50" fill="currentColor"><path d="M12 2C6.48 2 2 5.58 2 10c0 3.07 2.13 5.72 5.2 7.08-.14.85-.52 2.45-1.17 3.45a.5.5 0 00.43.75h11.08a.5.5 0 00.43-.75c-.65-1-1.03-2.6-1.17-3.45C19.87 15.72 22 13.07 22 10c0-4.42-4.48-8-10-8z"/></svg>
        </div>
        <p className="font-body text-sm text-neu-muted animate-pulse">Cargando...</p>
      </div>
    </div>
  );
}
