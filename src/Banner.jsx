import { useEffect, useState } from "react";
import axios from "./axios";
import requests from "./request";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);
      const movies = request.data.results;
      setMovie(movies[Math.floor(Math.random() * movies.length)]);
    }
    fetchData();
  }, []);

  return (
    <div
      className="text-white"
      style={{
        height: "85vh",
        backgroundImage: movie ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` : "none",
        backgroundColor: "#141414",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      {/* Dark overlay so text is readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, black, transparent)",
        }}
      />

      {/* Text and buttons */}
      <div style={{ position: "relative", padding: "48px", maxWidth: "600px" }}>

        <h1 className="text-5xl font-black mb-3">
          {movie?.title || movie?.name}
        </h1>

        <p className="text-gray-300 mb-6" style={{ fontSize: "15px" }}>
          {movie?.overview?.slice(0, 180)}...
        </p>

        <div className="flex gap-3">

          <button className="bg-white text-black px-8 py-2 rounded font-bold text-lg hover:bg-gray-200">
            ▶ Play
          </button>

          <button className="text-white px-8 py-2 rounded font-bold text-lg" style={{ background: "rgba(109,109,110,0.7)" }}>
            ⓘ More Info
          </button>

        </div>
      </div>
    </div>
  );
}

export default Banner;