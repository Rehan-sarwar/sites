export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Skeleton */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-700 h-[500px] animate-pulse" />

      {/* Featured Posts Skeleton */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="h-10 w-64 skeleton mx-auto mb-3" />
            <div className="h-6 w-96 skeleton mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-lg">
                <div className="h-64 sm:h-72 skeleton" />
                <div className="p-6 space-y-3">
                  <div className="h-4 w-20 skeleton" />
                  <div className="h-6 w-3/4 skeleton" />
                  <div className="h-4 w-1/2 skeleton" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Skeleton */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="h-10 w-64 skeleton mx-auto mb-3" />
            <div className="h-6 w-96 skeleton mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md">
                <div className="h-48 skeleton" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-20 skeleton" />
                  <div className="h-5 w-full skeleton" />
                  <div className="h-4 w-full skeleton" />
                  <div className="h-4 w-2/3 skeleton" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}