"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaFileAlt, FaDownload } from "react-icons/fa";
import DownloadFormModal from "./DownloadFormModal";

const downloadItems = [
    {
        id: 1,
        title: "Driver Card Overview",
        description: "Complete product lineup and features",
        file_path: "#",
    },
    {
        id: 2,
        title: "Technical Data Sheets",
        description: "Complete product lineup and features",
        file_path: "#",
    },
    {
        id: 3,
        title: "Wiring Diagram",
        description: "Connection and integration guides",
        file_path: "#",
    },
    {
        id: 4,
        title: "Installation & Mounting Guide",
        description: "Step-by-step setup instructions",
        file_path: "#",
    },
    {
        id: 5,
        title: "Troubleshooting & Maintenance",
        description: "Support and service documentation",
        file_path: "#",
    },
];

const DriverCardsDownloads = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDownload, setSelectedDownload] = useState(null);

    const handleDownloadClick = (doc) => {
        setSelectedDownload(doc);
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
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            {/* Subtle Background Accent */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative max-w-7xl mx-auto z-10 flex flex-col md:flex-row items-center gap-16 lg:gap-24">

                {/* Left: Featured Image with Glow */}
                <div className="w-full md:w-5/12 relative group">
                    <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full group-hover:bg-blue-500/30 transition-all duration-700" />
                    <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-2 shadow-2xl">
                        <div className="relative rounded-[2rem] overflow-hidden aspect-square md:aspect-[4/5] lg:aspect-square">
                            <Image
                                src="/images/retrofit/download.png"
                                alt="Documentation"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#02101c]/60 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>

                {/* Right: Technical Documents Content */}
                <div className="w-full md:w-7/12 space-y-8">
                    <div>
                        <p className="text-[#D8B265] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">
                            RESOURCES
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 font-outfit">
                            Document <span className="text-[#8ed3e3]">Download</span>
                        </h2>
                        <p className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed">
                            Access all technical documentation, guides, and specifications.
                        </p>
                    </div>

                    {/* Documents List */}
                    <div className="space-y-4">
                        {downloadItems.map((doc) => (
                            <button
                                key={doc.id}
                                onClick={() => handleDownloadClick(doc)}
                                className="w-full flex items-center justify-between p-4 md:p-5 rounded-2xl border border-blue-500/20 bg-[#051625] hover:bg-blue-500/10 hover:border-cyan-500/40 transition-all duration-300 group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-900/40 text-[#8ed3e3] border border-blue-500/20 group-hover:bg-cyan-500 group-hover:text-[#02101c] transition-all duration-500">
                                        <FaFileAlt size={20} />
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <span className="text-white font-bold text-sm md:text-base group-hover:text-[#8ed3e3] transition-colors font-outfit">
                                            {doc.title}
                                        </span>
                                        <span className="text-gray-500 text-[10px] md:text-xs">
                                            {doc.description}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-[#8ed3e3] group-hover:text-white transition-colors ml-4">
                                    <span className="text-[10px] font-bold tracking-widest uppercase">PDF</span>
                                    <FaDownload size={14} />
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Download All Button */}
                    <div className="pt-4 flex justify-center md:justify-start">
                        <button className="theme-btn px-10 py-3.5 tracking-[0.2em] text-[10px] md:text-xs font-bold">
                            DOWNLOAD ALL
                        </button>
                    </div>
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

export default DriverCardsDownloads;
