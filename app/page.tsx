"use client";

import HeroSection from "@/components/HeroSection";
import { API_URL, IMAGE_PATH } from "@/constants";
import { Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [movies, setMovies] = useState<Imovie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchMovies = async (query = "") => {
    try {
      const res = await fetch(
        query
          ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}`
          : `${API_URL}/discover/movie`,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          },
        },
      );

      const data = await res.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <>
      <HeroSection
        movies={movies.slice(0, 5)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="flex flex-col mx-4 md:mx-10 mt-0 mb-10">
        <div className="mb-10">
          <h2 className="text-xl md:text-3xl font-bold text-alabaster mb-3">
            {searchTerm ? `Results for "${searchTerm}"` : "Popular Right Now"}
          </h2>
          <p className="text-sm md:text-lg text-santas-gray">
            Explore what everyone is watching
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="group">
              <div className="relative overflow-hidden cursor-pointer group rounded-xl">
                <Image
                  className="group-hover:scale-110 duration-500 h-full w-full object-cover"
                  src={
                    movie.poster_path
                      ? `${IMAGE_PATH}${movie.poster_path}`
                      : "/placeholder-image.svg"
                  }
                  width={250}
                  height={250}
                  alt={movie.title}
                />
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-xl bg-black/70 px-2.5 py-1 backdrop-blur-sm">
                  <Star className="h-3.5 w-3.5 text-saffron fill-saffron" />
                  <span className="text-sm font-semibold text-white">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100">
                  <p className="line-clamp-4 text-sm text-white/90 text-center">
                    {movie.overview}
                  </p>
                </div>
              </div>
              <div className="mt-3 px-1">
                <h3 className="font-semibold text-sm md:text-base transition-colors group-hover:text-red-500">
                  {movie.title}
                </h3>
                <p className="text-santas-gray text-xs md:text-sm">
                  {movie.release_date?.split("-")[0]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}