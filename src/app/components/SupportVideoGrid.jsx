"use client";

import React, { useState, useEffect } from 'react';
import { FaPlay, FaArrowRight, FaSearch } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

const SupportVideoGrid = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedVideo, setSelectedVideo] = useState(null);

    const filters = ['All', 'Setup', 'Installation', 'Maintenance', 'Troubleshooting', 'Hardware', 'Configuration'];

    useEffect(() => {
        fetch('http://localhost:8000/api/video-tutorials')
            .then(res => res.json())
            .then(data => {
                // Take only up to 9 videos as requested
                setVideos(data.slice(0, 9));
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching videos:', err);
                setLoading(false);
            });
    }, []);

    const getEmbedUrl = (url) => {
        if (!url) return '';
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11)
            ? `https://www.youtube.com/embed/${match[2]}?autoplay=1`
            : url;
    };

    const filteredVideos = videos.filter(video => {
        const matchesFilter = activeFilter === 'All' || video.tags.includes(activeFilter);
        return matchesFilter;
    });

    return (
        <section className="bg-[#071424] py-24 px-6 md:px-12 font-outfit relative overflow-hidden border-t border-white/5">
            {/* GRID BACKGROUND from IndustriesSection */}
            <div
                className="absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8ed3e3]/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                    VIDEO TUTORIALS
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                    Step-By-Step <span className="text-[#8ed3e3]">Guides</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed mb-16 px-4">
                    Master your Vignan controllers with detailed visual instructions, from initial wiring to advanced system configuration.
                </p>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {filters.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 border ${activeFilter === filter
                                ? 'bg-[#8ed3e3] border-[#8ed3e3] text-[#02101c]'
                                : 'bg-[#1e293b] border-[#1e293b] text-gray-400 hover:border-white/30 hover:text-white'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Video Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-[#8ed3e3]/20 border-t-[#8ed3e3] rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                        {filteredVideos.map((video) => (
                            <div
                                key={video.id}
                                onClick={() => setSelectedVideo(video)}
                                className="group bg-[#0a1a2a]/40 backdrop-blur-md border border-[#1e293b] rounded-[1.5rem] overflow-hidden hover:border-[#8ed3e3]/30 transition-all duration-500 flex flex-col h-full cursor-pointer hover:shadow-[0_0_30px_rgba(142,211,227,0.1)]"
                            >
                                {/* Thumbnail container */}
                                <div className="relative aspect-video overflow-hidden">
                                    <Image
                                        src={video.thumbnail_url}
                                        alt={video.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Video Tutorial Badge */}
                                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 bg-black/40 backdrop-blur-md border border-white/20 rounded-md">
                                        <FaPlay className="text-[8px] text-[#8ed3e3]" />
                                        <span className="text-[9px] font-bold tracking-widest text-white uppercase">Video Tutorial</span>
                                    </div>

                                    {/* Time Badge */}
                                    <div className="absolute bottom-4 right-4 flex items-center gap-1 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded-md">
                                        <FaArrowRight className="text-[8px] text-gray-400 rotate-45" />
                                        <span className="text-[9px] font-bold text-white">12:34</span>
                                    </div>

                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-16 h-16 bg-[#8ed3e3] rounded-full flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                                            <FaPlay className="text-[#02101c] text-xl ml-1" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow items-start">
                                    <h3 className="text-lg font-bold mb-4 group-hover:text-[#8ed3e3] transition-colors leading-tight text-white">
                                        {video.title}
                                    </h3>
                                    <p className="text-gray-400 text-[13px] mb-8 line-clamp-2 flex-grow leading-relaxed font-medium">
                                        {video.description}
                                    </p>

                                    <div className="w-full pt-6 border-t border-[#1e293b] flex items-center justify-between">
                                        <span className="text-[10px] font-bold tracking-[0.1em] text-gray-500 uppercase">{video.series}</span>
                                        <div className="flex gap-4">
                                            {video.tags && video.tags.slice(0, 2).map(tag => (
                                                <span key={tag} className="text-[10px] font-bold tracking-[0.1em] text-[#8ed3e3] uppercase">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {filteredVideos.length === 0 && !loading && (
                    <div className="text-center py-20 text-gray-500 italic">
                        No tutorials found matching your criteria.
                    </div>
                )}

                {/* View All Button */}
                {!loading && (
                    <div className="mt-20">
                        <Link
                            href="/Support/tutorials"
                            className="theme-btn px-10 py-4 uppercase text-xs tracking-widest inline-flex items-center gap-3 shadow-[0_0_20px_rgba(142,211,227,0.2)]"
                        >
                            VIEW ALL TUTORIALS <FaArrowRight />
                        </Link>
                    </div>
                )}
            </div>

            {/* Video Modal */}
            {selectedVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-xl transition-all duration-300"
                    onClick={() => setSelectedVideo(null)}
                >
                    <div
                        className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden border border-[#1e293b] shadow-[0_0_50px_rgba(142,211,227,0.1)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
                            onClick={() => setSelectedVideo(null)}
                        >
                            <span className="text-xl text-white">×</span>
                        </button>

                        <iframe
                            src={getEmbedUrl(selectedVideo.video_url)}
                            title={selectedVideo.title}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </section>
    );
};

export default SupportVideoGrid;
