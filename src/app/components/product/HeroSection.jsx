import Link from "next/link";

export default function HeroSection({ product }) {
    return (
        <section className="relative w-full min-h-screen flex items-center pt-40 pb-24 overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('/images/products-inner/hero/image.png')` }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/40 to-transparent z-10" />
            </div>

            <div className="container mx-auto px-6 md:px-16 lg:px-24 relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-6 animate-fade-in-up">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                        <span className="text-white text-xs md:text-sm font-bold tracking-[0.2em] uppercase">
                            {product.badge || product.category?.name || "Injection Molding Controllers"}
                        </span>
                    </div>

                    {/* Title & Tagline */}
                    <div className="space-y-2">
                        <h1 className="text-4xl md:text-6xl font-bold text-white font-outfit leading-tight">
                            {product.name}
                        </h1>
                        <h2 className="text-lg md:text-xl text-gray-400 font-light tracking-wide">
                            {product.tagline}
                        </h2>
                    </div>

                    {/* Description */}
                    <div className="text-gray-400 text-base leading-relaxed max-w-xl whitespace-pre-line">
                        {product.hero_description}
                    </div>

                    {/* Tech Stats - Styled boxes matching reference design */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-6 mt-6">
                        {(() => {
                            // Helper function to find spec by label
                            const findSpec = (label) => product.specs?.find(s => s.label === label);

                            const screenSize = findSpec("Screen Size");
                            const resolution = findSpec("Resolution");
                            const connectivity = findSpec("Communication Ports");
                            const ioCapacity = findSpec("I/O Capacity");
                            const bestFor = findSpec("Best For");

                            const formatConnectivity = (val) => {
                                if (!val) return "";
                                const upper = String(val).toUpperCase();
                                const parts = [];

                                if (upper.includes("USB") || upper.includes("IXUSB")) parts.push("USB");
                                if (upper.includes("ETHERNET")) parts.push("Ethernet");
                                if (upper.includes("WIFI") || upper.includes("WI-FI")) parts.push("WiFi");

                                const alphaNumeric = upper.match(/[A-Z]+\d+/g);
                                if (alphaNumeric) {
                                    alphaNumeric.forEach(match => {
                                        if (!match.includes("USB") && !match.includes("WIFI") && !match.includes("ETHERNET")) {
                                            parts.push(match);
                                        }
                                    });
                                }

                                if (parts.length > 0) {
                                    return [...new Set(parts)].join(" / ");
                                }
                                return val; // Fallback if no specific patterns were found
                            };

                            const stats = [
                                {
                                    label: "Screen Size",
                                    value: screenSize?.value,
                                    icon: "📱" // Placeholder
                                },
                                {
                                    label: "Resolution",
                                    value: resolution?.value,
                                    icon: "🖥️" // Placeholder
                                },
                                {
                                    label: "Connectivity",
                                    value: formatConnectivity(connectivity?.value),
                                    icon: "📡", // Placeholder
                                    show: !!connectivity
                                },
                                {
                                    label: "I/O Capacity",
                                    value: ioCapacity?.value,
                                    icon: "⚡" // Placeholder
                                },
                                {
                                    label: "Best For",
                                    value: bestFor?.value,
                                    icon: "🏭", // Placeholder
                                    colSpan: "sm:col-span-2"
                                },
                            ];

                            return stats.filter(stat => stat.value && stat.show !== false).map((stat, index) => (
                                <div
                                    key={index}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-700/30 backdrop-blur-sm hover:border-blue-600/50 transition-all ${stat.colSpan || ""}`}
                                >
                                    {/* Icon placeholder */}
                                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-lg">
                                        {stat.icon}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-bold text-sm md:text-base leading-tight mb-0.5">
                                            {stat.value}
                                        </p>
                                        <p className="text-blue-300/70 text-[10px] uppercase tracking-wider font-medium">
                                            {stat.label}
                                        </p>
                                    </div>
                                </div>
                            ));
                        })()}
                    </div>

                    {/* CTA Buttons - Moved below stats */}
                    <div className="flex flex-wrap gap-4 pt-10">
                        <button className="theme-btn tracking-widest text-xs md:text-sm">
                            Download Brochure
                        </button>
                        <button className="px-6 py-2.5 text-xs md:text-sm tracking-widest uppercase border border-white rounded-full hover:bg-white hover:text-black transition">
                            Request A Quote
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative flex justify-center lg:justify-end">
                    {/* Glow Effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/20 blur-[100px] rounded-full pointers-events-none" />

                    <img
                        src={product.image}
                        alt={product.name}
                        className="relative z-10 w-full max-w-lg object-contain drop-shadow-2xl animate-float"
                    />
                </div>
            </div>
        </section>
    );
}
