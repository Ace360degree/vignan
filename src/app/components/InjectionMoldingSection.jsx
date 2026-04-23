"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchProductsByCategory } from "@/lib/api";
import DownloadFormModal from "./DownloadFormModal";

const InjectionMoldingSection = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDownload, setSelectedDownload] = useState(null);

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

    const handleDownloadClick = (download) => {
        setSelectedDownload(download);
        setIsModalOpen(true);
    };

    const handleFormSubmitSuccess = () => {
        if (selectedDownload) {
            window.open(selectedDownload.file_path, "_blank");
            setIsModalOpen(false);
        }
    };

    return (
        <section id="products" className="relative bg-[radial-gradient(circle_at_center,#061023,#072138)] text-white py-12 md:py-24 px-4 md:px-12 overflow-hidden">
            <div className="relative max-w-7xl mx-auto z-10">
                {/* Header */}
                <div className="text-center mb-8 md:mb-16">
                    <p className="text-[#F7C948] uppercase text-[10px] md:text-xs font-semibold tracking-widest mb-3 md:mb-4">
                        Our Products
                    </p>

                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 px-2">
                        Controller Range for <span className="text-[#7cc6ff]">Injection Molding</span>
                    </h2>

                    <p className="text-sm md:text-base text-gray-300 max-w-3xl mx-auto px-2">
                        Choose from our lineup of high-performance HMIs designed to meet diverse machine and production needs.
                    </p>
                </div>
                {/* testing */}
                {/* Product Grid */}
                {loading ? (
                    <div className="flex justify-center py-12 md:py-20">
                        <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-[#7cc6ff]/20 border-t-[#7cc6ff] rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="group relative rounded-2xl transition-all duration-300 hover:-translate-y-1"
                            >
                                {/* Outer Glow Border */}
                                <div className="absolute inset-0 rounded-2xl p-[3px] bg-gradient-to-b from-[#0c2e4e] to-[#73a4af] group-hover:from-[#93d4e3] group-hover:to-[#93d4e3]" />

                                {/* Card */}
                                <div className="relative rounded-[14px] p-4 md:p-6 lg:p-8 bg-gradient-to-b from-[#0f3554] to-[#020f1d] flex flex-row gap-3 md:gap-6 h-full border-2 border-[#668f99]">

                                    {/* Image */}
                                    <div className="flex-shrink-0 w-24 md:w-40 relative min-h-[160px]">
                                        <Image
                                            src={product.image || "/images/injection-molding/hmi-controller.png"}
                                            alt={product.name}
                                            fill
                                            sizes="(max-width: 768px) 100px, 160px"
                                            className="object-contain drop-shadow-md"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col justify-between flex-1 min-w-0">

                                        <div>
                                            <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                                                <h3 className="text-lg md:text-xl font-bold">{product.name}</h3>
                                                {product.list_badge && (
                                                    <span className="text-[9px] md:text-[10px] px-2 md:px-3 py-1 rounded-full bg-[#1e5b8c] text-white tracking-widest whitespace-nowrap">
                                                        {product.list_badge}
                                                    </span>
                                                )}
                                            </div>

                                            <p className="text-xs md:text-sm text-[#7cc6ff] mb-3 md:mb-4">
                                                {product.subtitle}
                                            </p>

                                            <ul className="text-xs md:text-sm text-white/90 space-y-1">
                                                {product.features?.map((f, i) => (
                                                    <li key={i}>• {f.feature}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col sm:flex-row gap-2 md:gap-4 mt-4 md:mt-6">
                                            <Link href={`/product/${product.id}`} className="theme-btn tracking-widest text-[10px] md:text-sm px-3 md:px-7 py-1.5 md:py-2 text-center whitespace-nowrap">
                                                VIEW DETAILS
                                            </Link>
                                            <button
                                                className="px-3 md:px-5 py-1.5 md:py-4 text-[10px] md:text-xs rounded-full border border-white/40 text-white tracking-widest hover:opacity-90 hover:scale-105 active:scale-95 text-center whitespace-nowrap"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    if (product.downloads && product.downloads.length > 0) {
                                                        handleDownloadClick(product.downloads[0]);
                                                    } else {
                                                        window.location.href = `/product/${product.id}#technical-documents`;
                                                    }
                                                }}
                                            >
                                                DOWNLOAD PDF
                                            </button>
                                        </div>
                                    </div>

                                    {/* Inner Glow */}
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <DownloadFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                download={selectedDownload}
                onSubmitSuccess={handleFormSubmitSuccess}
            />
        </section>
    );
};

export default InjectionMoldingSection;
