"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import DownloadFormModal from "./DownloadFormModal";

const downloadItems = [
    {
        label: "Complete solution overview",
        title: "Retrofit Overview PDF",
        description: "Complete solution overview",
        link: "#",
    },
    {
        label: "Full compatibility chart",
        title: "Supported Machine Brands List",
        description: "Complete solution overview",
        link: "#",
    },
    {
        label: "Technical specifications",
        title: "Standard Retrofit Kit Components",
        description: "Complete solution overview",
        link: "#",
    },
    {
        label: "Preparation guide",
        title: "Pre-Retrofit Checklist",
        description: "Complete solution overview",
        link: "#",
    },
];

const RetrofitDownloads = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDownload, setSelectedDownload] = useState(null);

    const handleDownloadClick = (doc) => {
        setSelectedDownload({
            name: doc.title,
            file_path: doc.link
        });
        setIsModalOpen(true);
    };

    const handleFormSubmitSuccess = () => {
        if (selectedDownload && selectedDownload.file_path !== "#") {
            window.open(selectedDownload.file_path, "_blank");
            setIsModalOpen(false);
        } else {
            setIsModalOpen(false);
        }
    };

    return (
        <section className="bg-[#02101c] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        RESOURCES
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Document <span className="text-[#8ed3e3]">Downloads</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Access detailed technical documentation and resources for your retrofit project.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-stretch">
                    {/* Left Side: 2x2 Grid */}
                    <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {downloadItems.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#051625] border border-blue-900/30 rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300 group"
                            >
                                <div>
                                    <div className="w-12 h-12 rounded-xl bg-blue-900/20 flex items-center justify-center mb-4 border border-blue-500/20 group-hover:bg-cyan-500/10 transition-colors">
                                        <FaFilePdf className="text-[#8ed3e3] text-xl" />
                                    </div>
                                    <p className="text-[#D8B265] text-[10px] font-bold uppercase tracking-wider mb-2">
                                        {item.label}
                                    </p>
                                    <h3 className="text-white font-bold text-lg mb-2 font-outfit group-hover:text-[#8ed3e3] transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-500 text-xs mb-4">
                                        {item.description}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleDownloadClick(item)}
                                    className="flex items-center gap-3 text-white text-sm font-bold mt-auto group/btn transition-all"
                                >
                                    <span className="group-hover/btn:underline flex items-center gap-2">
                                        download PDF
                                        <FaDownload className="text-cyan-400 text-xs" />
                                    </span>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Right Side: Featured Image */}
                    <div className="lg:w-1/2 relative min-h-[400px] rounded-[2rem] overflow-hidden border border-blue-900/30">
                        <Image
                            src="/images/retrofit/download.png"
                            alt="Documentation"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#02101c]/80 via-transparent to-transparent" />

                        {/* Overlay Content (Optional stylized text if needed) */}
                        <div className="absolute bottom-8 left-8">
                            {/* Add any text if needed */}
                        </div>
                    </div>
                </div>

                {/* Bottom Button */}
                <div className="flex justify-center mt-16">
                    <button className="theme-btn">
                        Download All
                    </button>
                </div>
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

export default RetrofitDownloads;
