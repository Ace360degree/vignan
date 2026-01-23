"use client";

import React from "react";

const WhyChooseVignanGrid = ({
    badge = "HOW VIGNAN ENHANCES INDUSTRIAL PERFORMANCE",
    title = <>Why Leading Machine Builders <span className="text-[#8ed3e3]">Choose Vignan</span></>,
    items = []
}) => {
    return (
        <section
            className="py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden"
            style={{
                background: "radial-gradient(ellipse at 50% 100%, #050919 0%, #08243d 100%)"
            }}
        >
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs uppercase text-yellow-500 tracking-[0.3em] font-medium mb-4">
                        {badge}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white mb-6 leading-tight text-center">
                        {title}
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="relative rounded-2xl p-8 bg-transparent border-2 border-[#8ed3e3]/30 transition-all duration-300 hover:border-[#8ed3e3] hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] group flex flex-col items-start"
                        >
                            {/* Icon Box */}
                            <div className="w-12 h-12 rounded-xl bg-[#8ed3e3] flex items-center justify-center text-[#02101c] mb-6 group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-outfit font-bold text-white mb-3 group-hover:text-[#8ed3e3] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseVignanGrid;
