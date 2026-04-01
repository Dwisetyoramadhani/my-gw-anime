import { Link } from "react-router-dom";

const Card = ({ title, image, genres = [], duration, rating, id }) => {
  return (
    <Link to={`/anime/${id}`} className="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden dark:bg-gray-800">
      <div className="h-48 bg-gradient-to-br from-lime-500 to-lime-600">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Genre */}
        <div className="flex flex-wrap gap-2 mb-2">
          {genres.slice(0, 3).map((g, index) => (
            <span
              key={index}
              className="text-xs bg-lime-100 text-lime-700 px-2 py-1 rounded-md"
            >
              {g.name}
            </span>
          ))}
        </div>

        {/* Info */}
        <div className="text-sm text-gray-600 dark:text-gray-300 flex justify-between">
          <span>{duration || "N/A"}</span>
          <span>⭐ {rating || "N/A"}</span>
        </div>
      </div>
    </Link>
  );
};

export default Card;
