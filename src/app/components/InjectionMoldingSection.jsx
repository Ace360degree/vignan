"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchProductsByCategory } from "@/lib/api";

const InjectionMoldingSection = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProductsByCategory('injection-moulding-solutions');
                if (data) {
                    setProducts(data);
                }
            } catch (error) {
                console.error("Error fetching injection molding products:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">
            <div className="relative max-w-7xl mx-auto z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                        Our Products
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Controller Range for <span className="text-[#7cc6ff]">Injection Molding</span>
                    </h2>

                    <p className="text-gray-300 max-w-3xl mx-auto">
                        Choose from our lineup of high-performance HMIs designed to meet diverse machine and production needs.
                    </p>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#7cc6ff]/20 border-t-[#7cc6ff] rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {products.map((product) => (
                            <Link
                                href={`/product/${product.id}`}
                                key={product.id}
                                className="group relative rounded-2xl transition-all duration-300 hover:-translate-y-1"
                            >
                                {/* Outer Glow Border */}
                                <div className="absolute inset-0 rounded-2xl p-[3px] bg-gradient-to-b from-[#0c2e4e] to-[#73a4af] group-hover:from-[#93d4e3] group-hover:to-[#93d4e3]" />

                                {/* Card */}
                                <div className="relative rounded-[14px] p-6 md:p-8 bg-gradient-to-b from-[#0f3554] to-[#020f1d] flex gap-6 h-full">

                                    {/* Image */}
                                    <div className="flex-shrink-0">
                                        <Image
                                            src={product.image || "/images/injection-molding/hmi-controller.png"}
                                            alt={product.name}
                                            width={140}
                                            height={140}
                                            className="rounded-md object-contain"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col justify-between flex-1">

                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-xl font-bold">{product.name}</h3>
                                                {product.list_badge && (
                                                    <span className="text-[10px] px-3 py-1 rounded-full bg-[#1e5b8c] text-white tracking-widest">
                                                        {product.list_badge}
                                                    </span>
                                                )}
                                            </div>

                                            <p className="text-sm text-[#7cc6ff] mb-4">
                                                {product.subtitle}
                                            </p>

                                            <ul className="text-sm text-white/90 space-y-1">
                                                {product.features?.map((f, i) => (
                                                    <li key={i}>• {f.feature}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex gap-4 mt-6">
                                            <button className="theme-btn tracking-widest">
                                                VIEW DETAILS
                                            </button>
                                            {product.downloads && product.downloads.length > 0 && (
                                                <button
                                                    className="px-5 py-4 text-xs rounded-full border border-white/40 text-white tracking-widest hover:opacity-90 hover:scale-105 active:scale-95"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        window.open(product.downloads[0].file_path, '_blank');
                                                    }}
                                                >
                                                    DOWNLOAD PDF
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Inner Glow */}
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default InjectionMoldingSection;
