import React from "react";

export default function Page3() {
    const techStack = [
        { name: "React", color: "text-cyan-400" },
        { name: "AWS", color: "text-orange-400" },
        { name: "Cloud", color: "text-blue-400" },
        { name: "DevOps", color: "text-green-400" },
        { name: "Java", color: "text-red-400" },
        { name: "C++", color: "text-indigo-400" },
        { name: "Python", color: "text-yellow-400" },
        { name: "Docker", color: "text-sky-400" },
        { name: "Kubernetes", color: "text-blue-500" },
        { name: "GitHub", color: "text-gray-300" },
        { name: "Firebase", color: "text-amber-400" },
        { name: "Node.js", color: "text-green-300" },
        { name: "Express", color: "text-gray-400" },
        { name: "Tailwind CSS", color: "text-cyan-300" },
        { name: "MongoDB", color: "text-green-400" },
    ];

    return (
        <div className="relative w-full min-h-screen bg-[#353535] text-white flex items-center justify-center overflow-hidden">
            {/* Container with limited width */}
            <div className="w-[90%] md:w-[50%] bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-10 shadow-xl">
                <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
                    Our Technology Stack
                </h1>
                <p className="text-center text-gray-400 mb-8">
                    We build and deploy using the most modern technologies and cloud
                    services trusted by global enterprises.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {techStack.map((tech, index) => (
                        <div
                            key={index}
                            className="group flex items-center justify-center border border-white/10 rounded-xl py-4 px-3 bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                        >
                            <span
                                className={`font-semibold text-lg ${tech.color} group-hover:scale-110 transition-transform duration-200`}
                            >
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
