"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaCheck, FaTimes } from "react-icons/fa";
import { fetchProductsByCategory } from "@/lib/api";

const ComparisonSection = ({ product }) => {
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadRelated = async () => {
            try {
                // Fetch products in the same category (category slug needed)
                // Since product object might not have category slug directly but we know the current category
                // is 'injection-molding' based on context, or we can use a generic fetch if slug is available.
                // For now, using the slug mapping if available or hardcoded for the demo.
                const categorySlug = product.category_slug || 'injection-molding';
                const products = await fetchProductsByCategory(categorySlug);

                // Filter out current product and pick up to 3 others, total 4 columns max
                const filtered = products.filter(p => p.id !== product.id).slice(0, 3);
                setRelatedProducts([product, ...filtered]);
            } catch (error) {
                console.error("Failed to fetch related products for comparison", error);
                // Fallback to just the current product if fetch fails
                setRelatedProducts([product]);
            } finally {
                setLoading(false);
            }
        };

        loadRelated();
    }, [product]);

    if (loading) return null;

    const features = [
        { name: "Screen Size", key: "Screen Size", type: "spec" },
        { name: "Suitable For", key: "Best For", type: "spec" },
        { name: "I/O Capacity", key: "I/O Capacity", type: "spec" },
        { name: "Wi-Fi", key: "Wi-Fi", type: "feature-check" },
    ];

    const getVal = (p, feature) => {
        if (feature.type === "spec") {
            return p.specs?.find(s => s.label === feature.key)?.value || "N/A";
        }
        if (feature.type === "feature-check") {
            return p.features?.some(f => f.feature.toLowerCase().includes(feature.key.toLowerCase()));
        }
        return "N/A";
    };

    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="relative max-w-7xl mx-auto z-10 text-center">

                {/* Header */}
                <div className="mb-16">
                    <p className="text-[#F7C948] uppercase text-[10px] font-bold tracking-[0.4em] mb-3">
                        PRODUCT COMPARISON
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 font-outfit">
                        A Quick <span className="text-cyan-400">Comparison</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Compare {product.name} with similar models to find the right controller for your needs.
                    </p>
                </div>

                {/* Comparison Grid */}
                <div className="overflow-x-auto pb-8">
                    <div className="min-w-[800px] grid grid-cols-5 gap-4">

                        {/* Lead Column (Features List) */}
                        <div className="space-y-4">
                            <div className="h-20 flex items-center px-4 rounded-xl border border-white/5 bg-[#0f2a42]/40">
                                <span className="text-lg font-bold text-gray-300">Feature</span>
                            </div>
                            {features.map((f, i) => (
                                <div key={i} className="h-16 flex items-center px-4 rounded-xl border border-white/5 bg-[#0f2a42]/20">
                                    <span className="text-sm font-medium text-gray-400">{f.name}</span>
                                </div>
                            ))}
                        </div>

                        {/* Product Columns */}
                        {relatedProducts.map((p, idx) => (
                            <div key={p.id} className={`space-y-4 relative ${p.id === product.id ? 'z-20' : ''}`}>
                                {/* Highlight for Current Product */}
                                {p.id === product.id && (
                                    <>
                                        <div className="absolute -inset-2 rounded-[2rem] border-2 border-cyan-500/30 bg-cyan-500/5 pointer-events-none" />
                                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-[10px] font-bold tracking-widest text-cyan-300">
                                            CURRENT
                                        </div>
                                    </>
                                )}

                                {/* Model Name Card */}
                                <Link href={`/product/${p.id}`}>
                                    <div className={`h-20 flex items-center justify-center rounded-xl border transition-all duration-300 ${p.id === product.id
                                            ? 'border-cyan-500/50 bg-[#0f2a42] text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.15)]'
                                            : 'border-white/5 bg-[#0f2a42]/60 hover:border-white/20'
                                        }`}>
                                        <span className="text-lg font-bold">{p.name}</span>
                                    </div>
                                </Link>

                                {/* Values Cards */}
                                {features.map((f, i) => {
                                    const value = getVal(p, f);
                                    return (
                                        <div key={i} className={`h-16 flex items-center justify-center rounded-xl border ${p.id === product.id
                                                ? 'border-cyan-500/20 bg-[#02101c]/60'
                                                : 'border-white/5 bg-[#0f2a42]/30'
                                            }`}>
                                            {typeof value === "boolean" ? (
                                                value ? (
                                                    <FaCheck className="text-cyan-400 text-lg drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                                ) : (
                                                    <FaTimes className="text-gray-600 text-lg" />
                                                )
                                            ) : (
                                                <span className={`text-sm font-medium ${p.id === product.id ? 'text-white' : 'text-gray-400'}`}>
                                                    {value}
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComparisonSection;
