"use client";

import React from "react";
import { FaFileAlt, FaDownload } from "react-icons/fa";

const DownloadsSection = ({ product }) => {
    if (!product || !product.downloads) return null;

    return (
        <section className="bg-[#09243d] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            {/* Subtle Background Accent */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative max-w-7xl mx-auto z-10 flex flex-col md:flex-row items-center gap-16 lg:gap-24">

                {/* Left: Product Image with Glow */}
                <div className="w-full md:w-5/12 relative group">
                    <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full group-hover:bg-blue-500/30 transition-all duration-700" />
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-4">
                        <img
                            src={product.download_image || product.image}
                            alt={product.name}
                            className="w-full h-[700px] object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Right: Technical Documents Content */}
                <div className="w-full md:w-7/12 space-y-8">
                    <div>
                        <p className="text-[#F7C948] uppercase text-[10px] font-bold tracking-[0.4em] mb-3">
                            RESOURCES
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 font-outfit">
                            Technical <span className="text-[#82caf9]">Documents</span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                            Download comprehensive documentation for {product.name} installation, configuration, and maintenance.
                        </p>
                    </div>

                    {/* Documents List */}
                    <div className="space-y-4">
                        {product.downloads.map((doc) => (
                            <a
                                key={doc.id}
                                href={doc.file_path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-5 rounded-xl border border-blue-500/20 bg-blue-900/10 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                        <FaFileAlt size={20} />
                                    </div>
                                    <span className="text-white font-medium group-hover:text-cyan-300 transition-colors">
                                        {doc.title}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400 group-hover:text-white transition-colors">
                                    <span className="text-xs font-bold tracking-widest uppercase">PDF</span>
                                    <FaDownload size={16} />
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Download All Button */}
                    <div className="pt-4">
                        <button className="theme-btn px-8 py-3.5 tracking-widest text-xs font-bold">
                            DOWNLOAD ALL
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DownloadsSection;
