import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Card from "../Components/UI/Card";
import SkeletonCard from "../Components/UI/SkeletonCard";
import axios from "axios";

const Home = () => {
  const [anime, setAnime] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const URL = import.meta.env.VITE_API_URL;

  const getAllAnime = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${URL}/anime`);
      setAnime(res.data.data);
    } catch (err) {
      console.error("Error fetch:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllAnime();
  }, []);

  return (
    <>
      <Navbar />

      <div className="flex flex-col mx-auto dark:bg-gray-900 p-8 min-h-screen">
        <h3 className="text-2xl text-white pb-8 font-bold">
          Latest Anime
        </h3>

        {/* 🔥 STATE HANDLING */}
        {isLoading ? (
          <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : anime.length === 0 ? (
          <p className="text-white text-center">No Data</p>
        ) : (
          <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {anime.map((data) => (
              <Card
                key={data.mal_id}
                title={data.title}
                image={data.images.webp.image_url}
                genres={data.genres}
                duration={data.duration}
                rating={data.score}
                id={data.mal_id}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;