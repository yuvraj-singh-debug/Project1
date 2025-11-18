import React from "react";

export default function CompanyInfo() {
  return (
    <div className="w-full min-h-[60vh] bg-black text-white flex items-center justify-center px-6 py-16">
      <div className="max-w-5xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-cyan-400 tracking-wide">
          Sysmorph Private Limited
        </h1>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          Sysmorph is a technology-driven company specializing in innovative
          cloud-based web and mobile solutions. Based in Jaipur, India, we
          empower firms and emerging businesses to scale through modern
          software, DevOps, and cloud infrastructure expertise. Our team
          blends creativity with technical excellence to craft reliable,
          scalable, and impactful digital experiences that help organizations
          transform and grow in today’s connected world.
        </p>
      </div>
    </div>
  );
}
