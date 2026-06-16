import { useEffect, useState } from "react";
import axios from "./axios";
import YouTube from "react-youtube";
import movieTrailer from "movie-trailer";

function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
    }
    fetchData();
  }, [fetchUrl]);

  const handleClick = (movie) => {
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(movie.title || movie.name || "")
        .then((url) => {
          const urlParams = new URLSearchParams(new URL(url).search);
          setTrailerUrl(urlParams.get("v"));
        })
        .catch((error) => console.log(error));
    }
  };

  return (
    <div className="mb-8">

      <h2 className="text-white text-xl font-bold px-12 mb-3">
        {title}
      </h2>

      <div
        className="flex overflow-x-scroll gap-2 px-12 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        {movies.map((movie) => {
          if (!movie.poster_path) return null;
          return (
            <MovieCard
              key={movie.id}
              movie={movie}
              handleClick={handleClick}
            />
          );
        })}
      </div>

      {trailerUrl && (
        <div className="px-12 mt-4">
          <YouTube
            videoId={trailerUrl}
            opts={{
              height: "390",
              width: "100%",
              playerVars: { autoplay: 1 },
            }}
          />
        </div>
      )}

    </div>
  );
}

function MovieCard({ movie, handleClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => handleClick(movie)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex-shrink-0 cursor-pointer"
      style={{ width: "160px", height: "240px" }}
    >

      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title || movie.name}
        className="w-full h-full object-cover rounded"
        style={{
          opacity: hovered ? 0.4 : 1,
          transform: hovered ? "scale(1.08)" : "scale(1)",
          transition: "opacity 0.2s, transform 0.2s",
        }}
        loading="lazy"
      />

      {hovered && (
        <div
          className="absolute inset-0 rounded flex flex-col justify-end p-2"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.3) 60%, transparent)",
            transform: "scale(1.08)",
          }}
        >

          <div className="flex gap-2 mb-2">

            {/* Play button */}
            <div
              className="bg-white rounded-full flex items-center justify-center"
              style={{ width: 30, height: 30, fontSize: "14px", color: "black", paddingLeft: "2px" }}
            >
              ▶
            </div>

            {/* Add button */}
            <div
              className="rounded-full border-2 border-gray-400 flex items-center justify-center text-white"
              style={{ width: 30, height: 30, fontSize: "18px" }}
            >
              +
            </div>

          </div>

          <p className="text-white font-bold text-xs truncate mb-1">
            {movie.title || movie.name}
          </p>

        </div>
      )}

    </div>
  );
}

export default Row;