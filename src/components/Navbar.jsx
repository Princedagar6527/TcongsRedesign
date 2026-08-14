import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Placeholder */}
        <div className="text-2xl font-bold flex items-center gap-2">
          <span className="text-blue-500 text-3xl">t</span>
          <span className="tracking-wide">
            TCONGS{" "}
            <span className="text-sm text-blue-400 block -mt-1 text-xs">
              INFOTECH
            </span>
          </span>
        </div>

        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a
            href="#home"
            className="text-pink-500 border-b-2 border-pink-500 pb-1"
          >
            Home
          </a>
          <a href="#company" className="hover:text-pink-400 transition-colors">
            Company
          </a>
          <a href="#solution" className="hover:text-pink-400 transition-colors">
            Solution ⌄
          </a>
          <a href="#connect" className="hover:text-pink-400 transition-colors">
            Connect
          </a>
        </div>

        <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 flex items-center gap-2">
          Launch Your Idea 🚀
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
