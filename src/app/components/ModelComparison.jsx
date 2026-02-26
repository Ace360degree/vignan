"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaCheck, FaTimes } from "react-icons/fa";
import { fetchProductsByCategory } from "@/lib/api";

const ModelComparison = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProductsByCategory('injection-moulding-solutions');
                if (data) {
                    // Filter only products that have comparison specs
                    const comparisonProducts = data.filter(p =>
                        p.specs && p.specs.some(s => ['Screen Size', 'Suitable For', 'I/O Capacity', 'Wi-Fi'].includes(s.label))
                    );
                    setProducts(comparisonProducts.slice(0, 4));
                }
            } catch (error) {
                console.error("Error fetching comparison products:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    const getSpecValue = (product, label) => {
        const spec = product.specs?.find(s => s.label === label);
        if (!spec) return "-";

        // Handle boolean-like values for Wi-Fi
        if (label === 'Wi-Fi') {
            return spec.value === "1" || spec.value === "true";
        }
        return spec.value;
    };

    const features = [
        { label: "Screen Size", icon: null },
        { label: "Suitable For", icon: null },
        { label: "I/O Capacity", icon: null },
        { label: "Wi-Fi", icon: null },
    ];

    if (loading) {
        return (
            <div className="flex justify-center py-20 bg-[#02101c]">
                <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">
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
                        Compare SG101 with similar models to find the right controller for your needs.
                    </p>
                </div>

                {/* Comparison Grid */}
                <div className="flex flex-col md:flex-row gap-4 items-stretch justify-center">

                    {/* Feature Labels Pillar - Desktop Only */}
                    <div className="hidden md:flex flex-col gap-3 w-48 pt-[18px]">
                        <div className="h-16 flex items-center px-6 rounded-xl bg-[#0f2a42]/20 border border-white/5">
                            <span className="font-bold text-lg">Feature</span>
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
                            {products.map((product, pIdx) => {
                                const isCurrent = pIdx === 0;
                                return (
                                    <div key={product.id} className="relative group flex-shrink-0 w-[280px]">
                                        {isCurrent && (
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-cyan-500/20 border border-cyan-500/30 rounded-lg backdrop-blur-md z-10">
                                                <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">Current</span>
                                            </div>
                                        )}

                                        <div className={`flex flex-col h-full gap-3 p-[2px] rounded-2xl bg-gradient-to-b ${isCurrent ? 'from-cyan-500/40 to-transparent' : 'from-white/5 to-transparent'}`}>
                                            <div className={`flex flex-col h-full gap-3 p-4 rounded-[14px] bg-[#031525] backdrop-blur-xl ${isCurrent ? 'ring-1 ring-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.1)]' : ''}`}>

                                                {/* Model Name Card */}
                                                <div className="h-14 flex items-center justify-center rounded-xl bg-[#0f2a42]/60 border border-white/5 shadow-inner">
                                                    <span className={`text-lg font-bold ${isCurrent ? 'text-cyan-400' : 'text-white'}`}>{product.name}</span>
                                                </div>

                                                {/* Feature Values with Labels */}
                                                {features.map((feature, fIdx) => {
                                                    const val = getSpecValue(product, feature.label);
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
                            {products.map((product, pIdx) => {
                                const isCurrent = pIdx === 0; // SG101 is usually first
                                return (
                                    <div key={product.id} className="relative group">
                                        {isCurrent && (
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-cyan-500/20 border border-cyan-500/30 rounded-lg backdrop-blur-md">
                                                <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">Current</span>
                                            </div>
                                        )}

                                        <div className={`flex flex-col h-full gap-3 p-[2px] rounded-2xl bg-gradient-to-b ${isCurrent ? 'from-cyan-500/40 to-transparent' : 'from-white/5 to-transparent'}`}>
                                            <div className={`flex flex-col h-full gap-3 p-4 rounded-[14px] bg-[#031525] backdrop-blur-xl ${isCurrent ? 'ring-1 ring-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.1)]' : ''}`}>

                                                {/* Model Name Card */}
                                                <div className="h-16 flex items-center justify-center rounded-xl bg-[#0f2a42]/60 border border-white/5 shadow-inner">
                                                    <span className={`text-xl font-bold ${isCurrent ? 'text-cyan-400' : 'text-white'}`}>{product.name}</span>
                                                </div>

                                                {/* Feature Values */}
                                                {features.map((feature, fIdx) => {
                                                    const val = getSpecValue(product, feature.label);
                                                    return (
                                                        <div key={fIdx} className="h-16 flex items-center justify-center rounded-xl bg-[#0f2a42]/30 border border-white/5">
                                                            {typeof val === "boolean" ? (
                                                                val ? (
                                                                    <FaCheck className="text-cyan-400 text-xl drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                                                ) : (
                                                                    <FaTimes className="text-white/10 text-xl" />
                                                                )
                                                            ) : (
                                                                <span className="text-sm font-medium text-white/80 text-center px-2">{val}</span>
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

export default ModelComparison;
