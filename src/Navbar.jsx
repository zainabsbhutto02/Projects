import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className="fixed top-0 w-full z-50"
      style={{
        background: scrolled ? "black" : "transparent",
        transition: "background 0.5s",
      }}
    >
      <div className="flex items-center justify-between px-8 py-4">

        {/* Left side: Logo + Nav links */}
        <div className="flex items-center gap-8">

          <h1 className="text-red-600 text-4xl font-extrabold cursor-pointer">
            NETFLIX
          </h1>

          <div className="flex gap-5 text-gray-300 text-sm">
            <span className="cursor-pointer hover:text-white">Home</span>
            <span className="cursor-pointer hover:text-white">TV Shows</span>
            <span className="cursor-pointer hover:text-white">Movies</span>
            <span className="cursor-pointer hover:text-white">New & Popular</span>
            <span className="cursor-pointer hover:text-white">My List</span>
          </div>

        </div>

        {/* Right side: Icons */}
        <div className="flex items-center gap-5 text-white text-xl">

          <span className="cursor-pointer hover:text-gray-300">🔍</span>

          <span className="cursor-pointer hover:text-gray-300">🔔</span>

          {/* Avatar */}
          <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center cursor-pointer text-sm font-bold">
            U
          </div>

        </div>

      </div>
    </div>
  );
}

export default Navbar;