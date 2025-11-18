import React, { useEffect, useState, useRef } from "react";

export default function Page9() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  // Fade animation on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => setVisible(e.isIntersecting)),
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden text-white"
    >
      {/* 🎥 Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      >
        <source src="/videos/footer.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90" />

      {/* 🌟 Content */}
      <div
        className={`relative z-10 flex flex-col items-center text-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-widest text-cyan-400 drop-shadow-lg mb-10 animate-pulse">
          SYSMORPH
        </h1>

        <div className="flex gap-8 md:gap-12 text-lg text-gray-300 mb-10">
          <a
            href="#contact"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Contact
          </a>
          <a
            href="#privacy"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Privacy
          </a>
          <a
            href="#terms"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Terms & Conditions
          </a>
        </div>

        <p className="text-gray-400 italic text-base">
          Made with <span className="text-red-500">❤️</span> in India
        </p>
      </div>

      {/* ✨ Floating glow effect */}
      <div className="absolute bottom-10 w-full flex justify-center">
        <div className="animate-bounce text-cyan-400 text-sm opacity-80">
          © {new Date().getFullYear()} Sysmorph — All Rights Reserved
        </div>
      </div>
    </div>
  );
}
