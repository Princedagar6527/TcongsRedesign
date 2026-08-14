import React, { useRef, useEffect } from "react";

const CTASection = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error("Autoplay failed:", error);
      });
    }
  }, []);

  return (
    <section className="my-20 relative overflow-hidden bg-[#0a0a0c] py-24">
      <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[600px] h-[600px] bg-green-500/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/15 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <div className="text-gray-500 font-medium tracking-wide text-lg mb-2">
            Tcongs Infotech
          </div>

          <h2 className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-white">
            Build. Scale. <br />
            Grow Your Digital <br />
            Business.
          </h2>

          <p className="text-gray-300 max-w-md text-lg leading-relaxed opacity-90 pb-4 pt-2">
            At Tcongs Infotech, we deliver powerful web, app, and marketing
            solutions designed to help your business grow faster, scale smarter,
            and succeed globally.
          </p>

          <div>
            <button className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-8 py-3.5 rounded-lg font-bold transition-all transform hover:scale-105 flex items-center gap-2 text-base shadow-[0_0_20px_rgba(236,72,153,0.4)] border border-pink-400/50">
              Start Your Project 🚀{" "}
              <span className="text-xl leading-none">↗</span>
            </button>
          </div>
        </div>

        <div className="relative w-full flex justify-center lg:justify-end h-[450px] md:h-[550px] pl-0 md:pl-10 mt-10 lg:mt-0">
          <div className="w-full max-w-[480px] h-full relative">
            <div className="absolute inset-0 border border-white/20 rounded-xl bg-black/40 backdrop-blur-md shadow-2xl">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400 rounded-tl-xl drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-400 rounded-tr-xl drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-400 rounded-bl-xl drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-400 rounded-br-xl drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"></div>

              <div className="absolute top-4 left-5 text-[10px] text-gray-400 font-mono tracking-widest z-20 hidden md:block">
                DATA_STREAM_ACTIVE
              </div>
              <div className="absolute top-4 right-5 text-[10px] text-cyan-400/80 font-mono tracking-widest z-20">
                CLIP_STREAM
              </div>

              <div className="absolute inset-0 p-1 rounded-xl overflow-hidden z-10">
                <div className="w-full h-full relative rounded-lg overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-90"
                  >
                    <source
                      src="/ctaimage.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
