import React from "react";

const HeroSection = () => {
  return (
    <section className="relative pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center min-h-[90vh]">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-10 text-sm">
        <span className="text-pink-500">🛡️</span>
        <span className="text-gray-300">
          Trusted by businesses worldwide to build scalable digital solutions
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-5xl leading-tight mb-6">
        SMART DIGITAL <br />
        SOLUTIONS FOR MODERN <br />
        BUSINESSES
      </h1>

      <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10">
        We Help Brands Grow With{" "}
        <span className="text-pink-500 font-medium">Web, Apps & Marketing</span>{" "}
        Solutions Across The Globe.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
          Schedule Meeting
        </button>
        <button className="border border-white/20 hover:border-white/60 bg-transparent text-white px-8 py-3 rounded-full font-bold transition-colors">
          Services
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
