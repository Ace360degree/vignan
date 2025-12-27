"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaPlay, FaTimes } from "react-icons/fa";

const VideoShowcase = () => {
    const [selectedVideo, setSelectedVideo] = useState(null);

    const videos = [
        {
            id: 1,
            thumbnail: "/images/injection-molding/inaction1.png",
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
            title: "In Action 1",
        },
        {
            id: 3,
            thumbnail: "/images/injection-molding/inaction3.png",
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
            title: "In Action 3",
        },
        {
            id: 2,
            thumbnail: "/images/injection-molding/inaction2.png",
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
            title: "In Action 2",
        },
        {
            id: 4,
            thumbnail: "/images/injection-molding/inaction4.png",
            url: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
            title: "In Action 4",
        },
    ];

    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">
            <div className="relative max-w-5xl mx-auto z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs tracking-widest font-semibold mb-4">
                        In Action
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Vignan Controllers in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7cc6ff] to-[#93d4e3]">Action</span>
                    </h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* 1. Top Left */}
                    <div
                        onClick={() => setSelectedVideo(videos[0].url)}
                        className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group border border-white/10"
                    >
                        <Image src={videos[0].thumbnail} alt={videos[0].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                                <FaPlay className="text-white ml-1" size={24} />
                            </div>
                        </div>
                    </div>

                    {/* 3. Top Right (Spanning 2 rows heights) */}
                    <div
                        onClick={() => setSelectedVideo(videos[1].url)}
                        className="relative hidden md:block md:row-span-2 rounded-2xl overflow-hidden cursor-pointer group border border-white/10"
                    >
                        <Image src={videos[1].thumbnail} alt={videos[1].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                                <FaPlay className="text-white ml-1" size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Mobile version of Top Right (shown on small screens) */}
                    <div
                        onClick={() => setSelectedVideo(videos[1].url)}
                        className="relative block md:hidden aspect-video rounded-2xl overflow-hidden cursor-pointer group border border-white/10"
                    >
                        <Image src={videos[1].thumbnail} alt={videos[1].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                                <FaPlay className="text-white ml-1" size={24} />
                            </div>
                        </div>
                    </div>

                    {/* 2. Below Top Left */}
                    <div
                        onClick={() => setSelectedVideo(videos[2].url)}
                        className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group border border-white/10"
                    >
                        <Image src={videos[2].thumbnail} alt={videos[2].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                                <FaPlay className="text-white ml-1" size={24} />
                            </div>
                        </div>
                    </div>

                    {/* 4. Bottom Full Width */}
                    <div
                        onClick={() => setSelectedVideo(videos[3].url)}
                        className="relative col-span-1 md:col-span-2 aspect-video rounded-2xl overflow-hidden cursor-pointer group border border-white/10"
                    >
                        <Image src={videos[3].thumbnail} alt={videos[3].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                                <FaPlay className="text-white ml-1" size={24} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            {selectedVideo && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4">
                    <button
                        onClick={() => setSelectedVideo(null)}
                        className="absolute top-8 right-8 text-white hover:text-gray-300 transition-colors"
                    >
                        <FaTimes size={32} />
                    </button>
                    <div className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                        <iframe
                            src={selectedVideo}
                            className="w-full h-full"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </section>
    );
};

export default VideoShowcase;
