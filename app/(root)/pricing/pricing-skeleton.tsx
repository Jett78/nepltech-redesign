export const PricingSkeleton = () => {
  return (
    <div className="grid md:grid-cols-3 gap-10">
      {Array.from({ length: 3 }).map((_, idx) => {
        return (
          <div
            key={idx}
            className="md:w-72 w-full h-90 rounded-2xl p-6 bg-gray-200 animate-pulse"
          >
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>

            <div className="space-y-3 mb-6">
              <div className="h-6 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
            </div>

            <div className="h-32 bg-gray-300 rounded mb-6"></div>

            <div className="h-10 bg-gray-400 rounded-full"></div>
          </div>
        );
      })}
    </div>
  );
};
