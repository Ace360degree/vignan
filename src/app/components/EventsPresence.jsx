import React from 'react';
import { FaLightbulb, FaBolt, FaUsers, FaChartLine, FaGlobe, FaUserCheck } from 'react-icons/fa6';

const EventsPresence = () => {
    const features = [
        {
            icon: <FaLightbulb className="w-8 h-8" />,
            title: "Showcase New Technologies",
            description: "Demonstrate motion control, HMI systems, and automation upgrades"
        },
        {
            icon: <FaBolt className="w-8 h-8" />,
            title: "Live Product Demos",
            description: "Real-time applications through interactive demonstrations"
        },
        {
            icon: <FaUsers className="w-8 h-8" />,
            title: "Industry Engagement",
            description: "Connect with OEMs, machine builders, and automation integrators"
        },
        {
            icon: <FaChartLine className="w-8 h-8" />,
            title: "Global Insights",
            description: "Understand automation trends and bring those insights to our R&D"
        },
        {
            icon: <FaGlobe className="w-8 h-8" />,
            title: "Expand Presence",
            description: "Strengthen collaborations and expand our global reach"
        },
        {
            icon: <FaUserCheck className="w-8 h-8" />,
            title: "Customer Feedback Loop",
            description: "Capture real-world feedback to refine products and accelerate innovation."
        }
    ];

    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase mb-4">
                        EXPERT PERSPECTIVES
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Why Our Event <span className="text-[#8ed3e3]">Presence Matters</span>
                    </h2>
                    <p className="text-slate-400 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
                        discover in-depth guides, technical discussions, case studies, and thought leadership designed to empower your engineering and operations teams.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-[#02101c] border border-slate-800 rounded-3xl p-8 hover:border-[#8ed3e3] transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center"
                        >
                            {/* Icon Box */}
                            <div className="w-16 h-16 rounded-2xl bg-[#0a1926] border border-slate-700 flex items-center justify-center text-[#8ed3e3] mb-8 group-hover:scale-110 transition-transform duration-300 group-hover:border-[#8ed3e3]/50 group-hover:shadow-[0_0_20px_rgba(142,211,227,0.2)]">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#8ed3e3] transition-colors">
                                {feature.title}
                            </h3>

                            <p className="text-slate-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#8ed3e3]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EventsPresence;
