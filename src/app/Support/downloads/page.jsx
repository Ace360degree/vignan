"use client";

import React, { useState, useEffect } from "react";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import Link from "next/link";
import DownloadAccordian from "@/app/components/DownloadAccordian";
import DownloadItem from "@/app/components/DownloadItem";
import DownloadFormModal from "@/app/components/DownloadFormModal";
import { fetchDownloads } from "@/lib/api";

const DownloadCenterPage = () => {
    const [downloadGroups, setDownloadGroups] = useState({});
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDownload, setSelectedDownload] = useState(null);
    const [selectedSeries, setSelectedSeries] = useState("All Products");
    const [availableSeries, setAvailableSeries] = useState([]);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    useEffect(() => {
        fetchDownloadsData();
    }, []);

    const fetchDownloadsData = async () => {
        try {
            const data = await fetchDownloads();
            setDownloadGroups(data);

            // Extract unique series from all categories
            const allItems = Object.values(data).flat();
            const seriesSet = new Set(allItems.map(item => item.series).filter(Boolean));
            setAvailableSeries(Array.from(seriesSet).sort());

            setLoading(false);
        } catch (error) {
            console.error("Error fetching downloads:", error);
            setLoading(false);
        }
    };

    const handleDownloadClick = (download) => {
        setSelectedDownload(download);
        setIsModalOpen(true);
    };

    const handleFormSubmitSuccess = () => {
        if (selectedDownload) {
            const storageBase = process.env.NEXT_PUBLIC_STORAGE_BASE_URL || "";
            let finalPath = selectedDownload.file_path;

            // If the path starts with /downloads/, it's a backend storage path
            if (finalPath.startsWith("/downloads/")) {
                finalPath = `${storageBase}${finalPath}`;
            }

            window.open(finalPath, "_blank");
            setIsModalOpen(false);
        }
    };

    const filteredGroups = Object.entries(downloadGroups).reduce((acc, [category, items]) => {
        const filteredItems = items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.series?.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesSeries = selectedSeries === "All Products" || item.series === selectedSeries;

            return matchesSearch && matchesSeries;
        });

        if (filteredItems.length > 0) {
            acc[category] = filteredItems;
        }
        return acc;
    }, {});

    return (
        <main className="min-h-screen bg-[#010a12] text-white pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Back Button */}
                <Link
                    href="/Support"
                    className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 group"
                >
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-all">
                        <FaArrowLeft size={12} />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Back to Support & Resources</span>
                </Link>

                {/* Header Section */}
                <div className="mb-16">
                    <p className="text-[#F7C948] uppercase text-[10px] font-bold tracking-[0.4em] mb-4">
                        RESOURCE LIBRARY
                    </p>
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 font-outfit tracking-tight">
                        Download <span className="text-[#8ed3e3]">Center</span>
                    </h1>
                    <p className="text-white/40 text-lg max-w-2xl leading-relaxed">
                        Select the desired resource from the list of available titles below. Your complete library of manuals,
                        wiring diagrams, firmware updates, and documentation.
                    </p>
                </div>

                {/* Filters Section */}
                <div className="flex flex-col md:flex-row gap-4 mb-20 max-w-4xl">
                    {/* Search Bar */}
                    <div className="relative flex-1 group">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-white/20 group-focus-within:text-cyan-400 transition-colors">
                            <FaSearch size={18} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search Resources......"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#030d16]/50 border border-white/10 rounded-2xl py-5 pl-16 pr-6 outline-none focus:border-cyan-500/50 transition-all text-lg placeholder:text-white/20 backdrop-blur-xl shadow-2xl focus:ring-1 focus:ring-cyan-500/10"
                        />
                    </div>

                    {/* Product Filter */}
                    <div className="relative min-w-[240px] z-20">
                        <div
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="w-full bg-[#030d16]/50 border border-white/10 rounded-2xl py-5 px-6 outline-none hover:border-cyan-500/50 transition-all text-lg cursor-pointer text-white/60 hover:text-white backdrop-blur-xl shadow-2xl flex items-center justify-between"
                        >
                            <span>{selectedSeries}</span>
                            <svg className={`w-4 h-4 transition-transform duration-300 ${isFilterOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        
                        {isFilterOpen && (
                            <div className="absolute top-full left-0 w-full mt-2 bg-[#0a1622] border border-white/10 rounded-2xl shadow-2xl py-3 z-30 backdrop-blur-xl animate-fade-down animate-duration-200">
                                <div
                                    onClick={() => {
                                        setSelectedSeries("All Products");
                                        setIsFilterOpen(false);
                                    }}
                                    className={`px-6 py-3 cursor-pointer transition-colors ${selectedSeries === "All Products" ? "bg-white/10 text-cyan-400" : "hover:bg-white/5 hover:text-cyan-400"}`}
                                >
                                    All Products
                                </div>
                                {availableSeries.map(series => (
                                    <div
                                        key={series}
                                        onClick={() => {
                                            setSelectedSeries(series);
                                            setIsFilterOpen(false);
                                        }}
                                        className={`px-6 py-3 cursor-pointer transition-colors ${selectedSeries === series ? "bg-white/10 text-cyan-400" : "hover:bg-white/5 hover:text-cyan-400"}`}
                                    >
                                        {series}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Accordion Categories */}
                <div className="space-y-4">
                    {loading ? (
                        <div className="grid place-items-center py-20">
                            <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
                        </div>
                    ) : (
                        Object.entries(filteredGroups).map(([category, items], index) => (
                            <DownloadAccordian
                                key={category}
                                title={category === "Certificates" ? "Test Quality certificates" : category}
                                defaultOpen={index === 0}
                            >
                                <div className="space-y-3">
                                    {items.map(item => (
                                        <DownloadItem
                                            key={item.id}
                                            download={item}
                                            onClick={handleDownloadClick}
                                        />
                                    ))}
                                </div>
                            </DownloadAccordian>
                        ))
                    )}

                    {!loading && Object.keys(filteredGroups).length === 0 && (
                        <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
                            <p className="text-white/40 text-lg">No resources found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <DownloadFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                download={selectedDownload}
                onSubmitSuccess={handleFormSubmitSuccess}
            />
        </main>
    );
};

export default DownloadCenterPage;
