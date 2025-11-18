import React, { useEffect, useRef, useState } from "react";

export default function Page7() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  // Simple fade animation
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => setVisible(e.isIntersecting)),
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const reviews = [
    {
      name: "Lokendra Singh",
      role: "Chief Executive Officer",
      text: "Their DevOps and automation work transformed our deployment speed completely.",
    },
    {
      name: "Rajkumar Singh",
      role: "Director of SK enterprises",
      text: "Sysmorph’s design team has an amazing eye for usability and detail.",
    },
    {
      name: "Jitender Singh",
      role: "Chief Executive Officer",
      text: "Incredible communication and top-notch technical delivery every time.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 md:px-20 py-20 flex flex-col items-center">
      <div
        ref={ref}
        className={`w-full max-w-6xl transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/*  Featured Review */}
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 text-center mb-12">
          What Our Clients Say
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
          <div className="relative w-full md:w-1/3 flex justify-center">
            <img
              src="https://readwriteindia.in/business-summit/images/mohit.webp"
              alt="Mohit Jajoo"
              className="rounded-2xl object-cover w-64 h-72 shadow-lg opacity-90 hover:opacity-100 transition duration-500"
            />
          </div>
          <div className="md:w-2/3">
            <h2 className="text-2xl font-semibold text-white">Mohit Jajoo</h2>
            <p className="text-gray-400 mb-4">CEO, Shubhashish Homes</p>
            <p className="italic text-lg text-gray-200 leading-relaxed">
              “The best team of experts at the most affordable prices.”
            </p>
          </div>
        </div>

        {/*  Other Reviews */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold text-cyan-400 mb-1">
                {r.name}
              </h3>
              <p className="text-gray-400 mb-3 text-sm">{r.role}</p>
              <p className="text-gray-200 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>

        {/*  Review Invitation */}
        <div className="text-center mb-20">
          <p className="text-gray-300 text-lg">
            Have you worked with us? We’d love your feedback!
          </p>
          <button className="mt-6 px-8 py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-500 text-black font-semibold transition">
            Write a Review
          </button>
        </div>

        {/*  Stats Line */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 border-t border-white/10 pt-8 text-gray-300 text-lg tracking-wide">
          <span>Happy Customers <span className="text-cyan-400 font-semibold">10+</span></span>
          <span>|</span>
          <span>Hours Spent on Craft <span className="text-cyan-400 font-semibold">5k+</span></span>
          <span>|</span>
          <span>Review Rate <span className="text-cyan-400 font-semibold">4.8★</span></span>
        </div>
      </div>
    </div>
  );
}
