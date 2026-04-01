const SkeletonCard = () => {
  return (
    <div className="animate-pulse bg-gray-800 rounded-xl overflow-hidden shadow">
      {/* IMAGE */}
      <div className="w-full h-60 bg-gray-700"></div>

      {/* CONTENT */}
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-700 rounded w-3/4"></div>
        <div className="h-3 bg-gray-700 rounded w-1/2"></div>

        <div className="flex gap-2 mt-2">
          <div className="h-3 w-10 bg-gray-700 rounded"></div>
          <div className="h-3 w-10 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;