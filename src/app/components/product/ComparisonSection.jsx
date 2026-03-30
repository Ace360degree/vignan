"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaCheck, FaTimes } from "react-icons/fa";
import { fetchProductsByCategory } from "@/lib/api";

const categoryConfigs = {
    'injection-moulding-solutions': {
        features: [
            { label: "Model Feature" },
            { label: "Screen Size" },
            { label: "Suitable for Machines" },
            { label: "I/O Compatibility" },
            { label: "Year of Release" },
            { label: "Wi-Fi" },
        ],
        filterLabels: ['Model Feature', 'Screen Size', 'Suitable for Machines', 'I/O Compatibility', 'Year of Release', 'Wi-Fi']
    },
    'blow-moulding-solutions': {
        features: [
            { label: "Model Feature" },
            { label: "Screen Size" },
            { label: "Suitable for Machines" },
            { label: "I/O Compatibility" },
            { label: "Proportional Valve compatibility" },
            { label: "Machine Real-time Graphics" },
            { label: "Year of Release" },
        ],
        filterLabels: ['Model Feature', 'Screen Size', 'Suitable for Machines', 'I/O Compatibility', 'Proportional Valve compatibility', 'Machine Real-time Graphics', 'Year of Release']
    }
};

const ComparisonSection = ({ product }) => {
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const currentSlug = product.category?.slug || 'injection-moulding-solutions';
    const config = categoryConfigs[currentSlug] || categoryConfigs['injection-moulding-solutions'];

    useEffect(() => {
        const loadRelated = async () => {
            try {
                const data = await fetchProductsByCategory(currentSlug);

                if (data) {
                    // Filter products that have at least one relevant spec for the category
                    const comparisonProducts = data.filter(p =>
                        p.specs && p.specs.some(s => config.filterLabels.includes(s.label))
                    );

                    // Ensure current product is first, then add 3 others (total up to 4)
                    const others = comparisonProducts
                        .filter(p => p.id !== product.id)
                        .slice(0, 3);
                    setRelatedProducts([product, ...others]);
                }
            } catch (error) {
                console.error("Failed to fetch related products for comparison", error);
                setRelatedProducts([product]);
            } finally {
                setLoading(false);
            }
        };

        loadRelated();
    }, [product, currentSlug, config.filterLabels]);

    const getVal = (p, label) => {
        const spec = p.specs?.find(s => s.label === label);
        if (!spec) return "-";

        let val = spec.value;

        // Handle common boolean-like labels
        if (label === 'Wi-Fi' || label === 'Proportional Valve compatibility' || label === 'Machine Real-time Graphics') {
            if (val === "1" || val === "true" || val === "Yes") {
                return true;
            } else if (val === "0" || val === "false" || val === "No" || val === "-") {
                return false;
            }
        }
        
        return val;
    };

    const features = config.features;

    if (loading) return null;

    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="relative max-w-7xl mx-auto z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs tracking-widest font-semibold mb-4">
                        Product Comparison
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        A Quick <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7cc6ff] to-[#93d4e3]">Comparison</span>
                    </h2>

                    <p className="text-gray-300 max-w-2xl mx-auto">
                        Compare {product.name} with similar models to find the right controller for your needs.
                    </p>
                </div>

                {/* Comparison Grid */}
                <div className="flex flex-col md:flex-row gap-4 items-stretch justify-center">

                    {/* Feature Labels Pillar - Desktop Only */}
                    <div className="hidden md:flex flex-col gap-3 w-48 pt-[18px]">
                        <div className="h-16 flex items-center px-6 rounded-xl bg-[#0f2a42]/20 border border-white/5">
                            <span className="font-bold text-lg text-gray-400">Feature</span>
                        </div>
                        {features.map((feature, idx) => (
                            <div key={idx} className="h-16 flex items-center px-6 rounded-xl bg-[#0f2a42]/20 border border-white/5">
                                <span className="text-white/60 font-medium">{feature.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Mobile: Horizontal Scroll Container */}
                    <div className="md:hidden overflow-x-auto pb-4 -mx-6 px-6">
                        <div className="flex gap-4 min-w-max">
                            {relatedProducts.map((p) => {
                                const isCurrent = p.id === product.id;
                                return (
                                    <div key={p.id} className="relative group flex-shrink-0 w-[280px]">
                                        {isCurrent && (
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-cyan-500/20 border border-cyan-500/30 rounded-lg backdrop-blur-md z-10">
                                                <span className="text-[#82caf9] text-xs font-bold tracking-widest uppercase">Current</span>
                                            </div>
                                        )}

                                        <div className={`flex flex-col h-full gap-3 p-[2px] rounded-2xl bg-gradient-to-b ${isCurrent ? 'from-cyan-500/40 to-transparent' : 'from-white/5 to-transparent'}`}>
                                            <div className={`flex flex-col h-full gap-3 p-4 rounded-[14px] bg-[#031525] backdrop-blur-xl ${isCurrent ? 'ring-1 ring-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.1)]' : ''}`}>

                                                {/* Model Name Card */}
                                                <div className="h-14 flex items-center justify-center rounded-xl bg-[#0f2a42]/60 border border-white/5 shadow-inner">
                                                    <span className={`text-lg font-bold ${isCurrent ? 'text-[#82caf9]' : 'text-white'}`}>{p.name}</span>
                                                </div>

                                                {/* Feature Values with Labels */}
                                                {features.map((feature, fIdx) => {
                                                    const val = getVal(p, feature.label);
                                                    return (
                                                        <div key={fIdx} className="flex flex-col gap-1">
                                                            <div className="text-[10px] text-white/40 font-medium px-2 uppercase tracking-wider">
                                                                {feature.label}
                                                            </div>
                                                            <div className="h-12 flex items-center justify-center rounded-xl bg-[#0f2a42]/30 border border-white/5">
                                                                {typeof val === "boolean" ? (
                                                                    val ? (
                                                                        <FaCheck className="text-cyan-400 text-lg drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                                                    ) : (
                                                                        <FaTimes className="text-white/10 text-lg" />
                                                                    )
                                                                ) : (
                                                                    <span className="text-xs font-medium text-white/80 text-center px-2">{val}</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Desktop: Product Columns Grid */}
                    <div className="hidden md:block flex-1">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {relatedProducts.map((p) => {
                                const isCurrent = p.id === product.id;
                                return (
                                    <div key={p.id} className="relative group">
                                        {isCurrent && (
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-cyan-500/20 border border-cyan-500/30 rounded-lg backdrop-blur-md">
                                                <span className="text-[#82caf9] text-xs font-bold tracking-widest uppercase">Current</span>
                                            </div>
                                        )}

                                        <div className={`flex flex-col h-full gap-3 p-[2px] rounded-2xl bg-gradient-to-b ${isCurrent ? 'from-cyan-500/40 to-transparent' : 'from-white/5 to-transparent'}`}>
                                            <div className={`flex flex-col h-full gap-3 p-4 rounded-[14px] bg-[#031525] backdrop-blur-xl ${isCurrent ? 'ring-1 ring-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.1)]' : ''}`}>

                                                {/* Model Name Card */}
                                                <div className="h-16 flex items-center justify-center rounded-xl bg-[#0f2a42]/60 border border-white/5 shadow-inner">
                                                    <span className={`text-xl font-bold ${isCurrent ? 'text-[#82caf9]' : 'text-white'}`}>{p.name}</span>
                                                </div>

                                                {/* Feature Values */}
                                                {features.map((feature, fIdx) => {
                                                    const val = getVal(p, feature.label);
                                                    return (
                                                        <div key={fIdx} className="h-16 flex items-center justify-center rounded-xl bg-[#0f2a42]/30 border border-white/5">
                                                            {typeof val === "boolean" ? (
                                                                val ? (
                                                                    <FaCheck className="text-cyan-400 text-xl drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                                                ) : (
                                                                    <FaTimes className="text-white/10 text-xl" />
                                                                )
                                                            ) : (
                                                                <span className="text-xs font-medium text-white/80 text-center px-2">{val}</span>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComparisonSection;
