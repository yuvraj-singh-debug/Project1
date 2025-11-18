import React, { useEffect, useState } from "react";

export default function Page2() {
  // Simple fade-in animation using React state
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videos/head.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center h-full text-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide mb-4">
          We Transform System
        </h1>

        {/* Paragraph */}
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 px-4">
          Innovative cloud-based web and mobile solutions for firms and emerging
          businesses crafted by the experts.
        </p>

        {/* Optional: small detail or button */}
        <button id = "#home" className="mt-8 px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md transition-all">
          Explore More
        </button>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm animate-bounce">
          ↓ Scroll Down for more information
        </div>
      </div>
    </div>
  );
}
