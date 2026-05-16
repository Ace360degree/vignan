"use client";

import React from "react";
import Image from "next/image";
import { FaIndustry, FaCogs, FaWind, FaBox } from "react-icons/fa";

const applications = [
    {
        title: "Injection Moulding Machines",
        description: "Complete retrofit for all tonnages",
        image: "/images/retrofit/retrofitapplications/2.png",
        icon: <FaIndustry className="text-[#8ed3e3] text-2xl" />,
    },
    {
        title: "Rubber Molding",
        description: "Precision control for rubber molding",
        image: "/images/retrofit/retrofitapplications/4.png",
        icon: <FaCogs className="text-[#8ed3e3] text-2xl" />,
    },
    {
        title: "Blow Moulding Lines",
        description: "Process optimization",
        image: "/images/retrofit/retrofitapplications/6.png",
        icon: <FaWind className="text-[#8ed3e3] text-2xl" />,
    },
    {
        title: "Packaging Systems",
        description: "Automated packaging lines",
        image: "/images/retrofit/retrofitapplications/5.png",
        icon: <FaBox className="text-[#8ed3e3] text-2xl" />,
    },
];

const RetrofitApplications = () => {
    return (
        <section className="bg-[#02101c] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        POPULAR APPLICATIONS
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Retrofit <span className="text-[#8ed3e3]">Applications</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Our retrofit solutions are commonly used across various industrial applications.
                    </p>
                </div>

                {/* Applications Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {applications.map((app, index) => (
                        <div
                            key={index}
                            className="relative group h-[350px] md:h-[450px] overflow-hidden rounded-[2rem] border border-blue-900/30 hover:border-cyan-500/50 transition-all duration-500 shadow-2xl"
                        >
                            {/* Background Image */}
                            <Image
                                src={app.image}
                                alt={app.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-[#02101c]/60 to-transparent opacity-90 group-hover:opacity-85 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                                {/* Icon Box */}
                                <div className="absolute top-8 left-8 md:top-12 md:left-12">
                                    <div className="w-16 h-16 rounded-2xl bg-[#02101c]/80 backdrop-blur-md border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors duration-500">
                                        {app.icon}
                                    </div>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 font-outfit tracking-tight">
                                    {app.title}
                                </h3>
                                <p className="text-gray-300 text-sm md:text-base font-light tracking-wide">
                                    {app.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RetrofitApplications;
