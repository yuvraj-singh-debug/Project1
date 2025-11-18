import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#353535] text-white overflow-hidden relative">
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#7a00ff40] rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#00d4ff30] rounded-full blur-[150px] animate-pulse"></div>

      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-10 py-5 z-50 backdrop-blur-md border-b border-white/10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[#7a00ff] to-[#fff] bg-clip-text text-transparent tracking-wide drop-shadow-md">
          SYSMORPH
        </h1>
        <div className="flex gap-5">
          {[
            { label: "Home", link: "#home" },
            { label: "Services", link: "#services" },
            { label: "How We Work", link: "#work" },
            { label: "FAQ's", link: "#faqs" },
          ].map((btn, i) => (
            <a
              key={i}
              href={btn.link}
              className="relative px-5 py-2 rounded-full font-medium text-sm md:text-base bg-[#121212]/70 hover:bg-[#2b2b2b] text-gray-200 hover:text-white hover:shadow-[0_0_10px_#00d4ff70] transition-all duration-300"
            >
              {btn.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-[2px] bg-gradient-to-r from-[#7a00ff] to-[#00d4ff] rounded-full transition-all duration-300"></span>
            </a>
          ))}
        </div>
      </nav>

      {/*  Hero Section */}
      <section
        id="home"
        className="flex flex-col md:flex-row justify-center items-center min-h-[90vh] px-6 md:px-16 pt-28 relative"
      >
        {/*  Text Section */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Empowering Your{" "}
            <span className="bg-gradient-to-r from-[#7a00ff] to-[#00d4ff] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Digital Future
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-lg mx-auto md:mx-0">
            We provide cutting-edge IT services that help businesses innovate,
            build, and grow in the digital era.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("services")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-[#7a00ff] to-[#00d4ff] text-white text-lg font-semibold hover:shadow-[0_0_10px_#00d4ff80] hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Get Started
          </button>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0 z-10">
          <img
            src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1169"
            alt="Tech Innovation"
            className="w-[90%] md:w-[80%] rounded-3xl shadow-2xl border border-white/10 hover:scale-[1.02] transition-transform duration-500"
          />
        </div>

        
      </section>

      {/*  Floating Chat Button */}
      <button className="fixed bottom-6 right-6 bg-gradient-to-r from-[#7a00ff] to-[#00d4ff] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all duration-300">
        
      </button>
    </div>
  );
};

export default Home;
