import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../Components/UI/Loader";

const Anime = () => {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const URL = import.meta.env.VITE_API_URL;

  const getAnime = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${URL}/anime/${id}`);
      setAnime(res.data.data);
    } catch (err) {
      console.error("Error fetch:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAnime();
  }, [id]);

  // 🔥 LOADING
  if (isLoading) {
    return <Loader />;
  }

  // 🔥 EMPTY
  if (!anime) {
    return <p className="text-white p-10">No Data</p>;
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen p-8">
      {/* HERO */}
      <div className="flex flex-col md:flex-row gap-8 mb-10">
        <img
          src={anime.images?.webp?.large_image_url}
          alt={anime.title}
          className="w-full md:w-72 rounded-xl shadow-lg"
        />

        <div>
          <h1 className="text-3xl font-bold mb-2">
            {anime.title}
          </h1>

          <p className="text-gray-400 mb-2">
            {anime.title_japanese}
          </p>

          <div className="flex gap-4 text-sm mb-4">
            <span>⭐ {anime.score}</span>
            <span>{anime.rating}</span>
            <span>{anime.year}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {anime.genres?.map((g) => (
              <span
                key={g.mal_id}
                className="bg-lime-600 px-2 py-1 text-xs rounded"
              >
                {g.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* TRAILER */}
      {anime.trailer?.embed_url && (
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4">
            Trailer
          </h2>

          <div className="w-full aspect-video">
            <iframe
              src={anime.trailer.embed_url}
              title="Anime Trailer"
              className="w-full h-full rounded-xl"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* INFO */}
      <div className="grid md:grid-cols-2 gap-6 mb-10 text-sm">
        <p><b>Type:</b> {anime.type}</p>
        <p><b>Episodes:</b> {anime.episodes}</p>
        <p><b>Status:</b> {anime.status}</p>
        <p><b>Duration:</b> {anime.duration}</p>
        <p><b>Season:</b> {anime.season} {anime.year}</p>
        <p><b>Source:</b> {anime.source}</p>
        <p><b>Rank:</b> #{anime.rank}</p>
        <p><b>Popularity:</b> #{anime.popularity}</p>
      </div>

      {/* SYNOPSIS */}
      <div>
        <h2 className="text-xl font-bold mb-2">Synopsis</h2>
        <p className="text-gray-300">
          {anime.synopsis}
        </p>
      </div>
    </div>
  );
};

export default Anime;