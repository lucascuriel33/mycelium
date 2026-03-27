export default function ProductsLoading() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header skeleton */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="h-3 w-32 rounded-full shadow-neu-inset animate-pulse mb-3" />
          <div className="h-8 w-48 rounded-base shadow-neu-inset animate-pulse" />
        </div>
        <div className="h-10 w-28 rounded-base shadow-neu-inset animate-pulse" />
      </div>

      {/* Filter pills skeleton */}
      <div className="flex gap-2 mb-8">
        {[80, 64, 56, 72].map((w, i) => (
          <div
            key={i}
            className="h-9 rounded-full shadow-neu-inset animate-pulse"
            style={{ width: w, animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>

      {/* Card grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="neu-card p-4 flex flex-col gap-4 animate-pulse"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {/* Image skeleton */}
            <div className="aspect-square rounded-[24px] shadow-neu-inset-deep" />
            {/* Text skeletons */}
            <div className="flex flex-col gap-2 px-1">
              <div className="h-2.5 w-16 rounded-full shadow-neu-inset" />
              <div className="h-4 w-3/4 rounded-full shadow-neu-inset" />
              <div className="h-3 w-full rounded-full shadow-neu-inset" />
              <div className="flex items-center justify-between mt-1">
                <div className="h-5 w-16 rounded-full shadow-neu-inset" />
                <div className="h-6 w-20 rounded-full shadow-neu-inset" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
