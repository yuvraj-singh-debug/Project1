import React from "react";

export default function Page5() {
  const mainServices = [
    {
      title: "Web & Mobile App Development",
      img: "https://images.unsplash.com/photo-1554306274-f23873d9a26c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      desc: "Crafting responsive, high-performance web and mobile applications with modern technologies.",
    },
    {
      title: "Cloud & DevOps Solutions",
      img: "https://images.unsplash.com/photo-1668854096784-3ce7679fa841?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332",
      desc: "Designing scalable cloud infrastructures and automated CI/CD pipelines for global availability.",
    },
    {
      title: "Custom CRM / ERP Systems",
      img: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
      desc: "Tailor-made enterprise solutions that align business operations with efficiency and growth.",
    },
  ];

  const extraServices = [
    {
      title: "Technology Collaboration",
      img: "https://images.unsplash.com/photo-1496115965489-21be7e6e59a0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      desc: "Partnering with organizations to build digital ecosystems that accelerate innovation.",
    },
    {
      title: "Consulting & UI/UX Design",
      img: "https://images.unsplash.com/photo-1602576666092-bf6447a729fc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332",
      desc: "Providing expert consultation and human-centered designs to ensure seamless user experiences.",
    },
  ];

  return (
    <div id = "services" className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 md:px-20 py-16 flex flex-col items-center">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-cyan-400 tracking-wide">
        Our Services
      </h1>

      {/* Description */}
      <p className="text-base text-gray-200 leading-relaxed mt-4 max-w-4xl text-center mb-16">
        The company specializes in web & mobile app development, cloud & DevOps
        services, custom CRM/ERP solutions, and supports businesses looking to
        scale in the digital era.
      </p>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-6xl mb-16">
        {mainServices.map((service, i) => (
          <div
            key={i}
            className="relative group rounded-2xl overflow-hidden shadow-lg transition-transform duration-500 hover:scale-[1.03]"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-64 object-cover opacity-80 group-hover:opacity-100 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-6">
              <h2 className="text-2xl font-semibold text-white mb-2">
                {service.title}
              </h2>
              <p className="text-gray-300 text-sm">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-10">
        {extraServices.map((service, i) => (
          <div
            key={i}
            className="relative group rounded-2xl overflow-hidden shadow-md transition-transform duration-500 hover:scale-[1.03]"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-56 object-cover opacity-80 group-hover:opacity-100 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-5">
              <h2 className="text-xl font-semibold text-white mb-1">
                {service.title}
              </h2>
              <p className="text-gray-300 text-sm">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
