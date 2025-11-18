import React, { useEffect, useRef, useState } from "react";

export default function Page6() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Fade-up animation using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div id = "work" className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-6 md:px-20 py-20">
      <div
        ref={sectionRef}
        className={`max-w-5xl transition-all duration-1000 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-cyan-400 mb-8 tracking-wide">
          How We Work
        </h1>

        {/* Intro Paragraph */}
        <p className="text-lg text-gray-300 text-center leading-relaxed max-w-3xl mx-auto mb-16">
          At Sysmorph, we don’t just develop — we transform. Our team focuses on
          understanding your vision deeply, translating it into seamless
          digital experiences. We believe in technology that adapts, evolves,
          and empowers.
        </p>

        {/* How We Work Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1550418290-a8d86ad674a6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt="How We Work"
              className="rounded-2xl w-full h-72 object-cover opacity-90 group-hover:opacity-100 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-2xl"></div>
            <h2 className="absolute bottom-5 left-6 text-2xl font-semibold text-white">
              How We Work
            </h2>
          </div>

          <div className="space-y-4 text-gray-300 text-base leading-relaxed">
            <p>
              Our workflow blends creativity with precision. From initial
              discovery to deployment, every project passes through thoughtful
              planning, agile development, and continuous feedback cycles.
            </p>
            <p>
              We follow a user-first design approach — ensuring that every line
              of code and every pixel serves a purpose. Collaboration,
              transparency, and innovation drive our everyday work.
            </p>
          </div>
        </div>

        {/* Our Thinking Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center mt-20">
          <div className="space-y-4 text-gray-300 text-base leading-relaxed order-2 md:order-1">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-3">
              Our Thinking
            </h2>
            <p>
              We think beyond software — we think transformation. Every
              challenge is an opportunity to build something smarter, faster,
              and more sustainable.
            </p>
            <p>
              Our belief: technology should simplify complexity. That’s why we
              combine modern engineering, deep curiosity, and empathy to build
              products that make a difference.
            </p>
          </div>

          <div className="relative group order-1 md:order-2">
            <img
              src="https://images.unsplash.com/photo-1629721671030-a83edbb11211?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=736"
              alt="Our Thinking"
              className="rounded-2xl w-full h-72 object-cover opacity-90 group-hover:opacity-100 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
