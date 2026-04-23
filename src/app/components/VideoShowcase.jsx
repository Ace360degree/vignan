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

                {/* Videos hidden as per request */}
                <div className="relative py-20 px-8 rounded-3xl border border-dashed border-white/20 bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                        <FaPlay className="text-white/20" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-400 mb-2">Videos are currently unavailable</h3>
                    <p className="text-gray-500 text-sm max-w-md">
                        We are currently updating our video library to bring you the latest demonstrations of our motion control technology.
                    </p>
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
