export default function BlogLoading() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <div className="h-3 w-28 rounded-full shadow-neu-inset animate-pulse mb-3" />
        <div className="h-8 w-40 rounded-base shadow-neu-inset animate-pulse" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="neu-card flex flex-col overflow-hidden animate-pulse"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="aspect-[16/9] m-4 mb-0 rounded-[24px] shadow-neu-inset-deep" />
            <div className="flex flex-col gap-3 p-5 pt-4">
              <div className="h-2.5 w-24 rounded-full shadow-neu-inset" />
              <div className="h-5 w-3/4 rounded-full shadow-neu-inset" />
              <div className="h-3 w-full rounded-full shadow-neu-inset" />
              <div className="h-3 w-2/3 rounded-full shadow-neu-inset" />
              <div className="flex items-center justify-between pt-2 mt-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full shadow-neu-inset" />
                  <div className="h-3 w-16 rounded-full shadow-neu-inset" />
                </div>
                <div className="w-8 h-8 rounded-full shadow-neu-inset" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
