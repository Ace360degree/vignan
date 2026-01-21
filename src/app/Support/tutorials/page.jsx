"use client";

import React, { useState, useEffect } from 'react';
import CommonHero from '../../components/CommonHero';
import { FaPlay, FaSearch, FaArrowRight, FaHeadset, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

const VideoTutorialsPage = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedVideo, setSelectedVideo] = useState(null);

    const filters = ['All', 'Setup', 'Installation', 'Maintenance', 'Troubleshooting', 'Hardware', 'Configuration'];

    useEffect(() => {
        fetch('http://localhost:8000/api/video-tutorials')
            .then(res => res.json())
            .then(data => {
                setVideos(data);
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
        const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            video.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'All' || video.tags.includes(activeFilter);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="font-outfit bg-[#071424] min-h-screen text-white pt-32 relative overflow-hidden">
            {/* GRID BACKGROUND from IndustriesSection */}
            <div
                className="absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <section className="pb-24 px-6 md:px-12 relative z-10">
                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Back Button */}
                    <div className="mb-8">
                        <Link href="/Support" className="inline-flex items-center gap-2 px-6 py-2 border border-white/20 rounded-full hover:bg-white/5 transition-all text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white group">
                            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> BACK TO SUPPORT & RESOURCES
                        </Link>
                    </div>

                    {/* Header */}
                    <div className="text-left mb-16 px-4">
                        <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                            SUPPORT
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">Video Tutorials</h2>
                        <p className="text-gray-400 max-w-2xl font-medium leading-relaxed mb-12">
                            Step-By-Step Video Guides To Help You Install, Configure, And Maintain Your Vignan Controllers.
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl relative group">
                            <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#8ed3e3] transition-colors" />
                            <input
                                type="text"
                                placeholder="Search Videos............"
                                className="w-full bg-[#0a1a2a]/60 border border-[#1e293b] rounded-full py-5 pl-16 pr-8 text-white focus:outline-none focus:border-[#8ed3e3]/50 transition-all backdrop-blur-md"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap justify-start gap-3 mb-16 px-4">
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
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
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
                                    <div className="p-8 flex flex-col flex-grow items-start text-left">
                                        <h3 className="text-lg font-bold mb-4 group-hover:text-[#8ed3e3] transition-colors leading-tight">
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
                </div>
            </section>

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

            {/* Need Assistance Section */}
            <section className="bg-gradient-to-b from-[#02101c] to-[#0a1a2a] py-24 text-center px-6 border-t border-[#1e293b]">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Need <span className="text-[#8ed3e3]">Assistance?</span></h2>
                    <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-lg">
                        Our engineering team is ready to support you with installation, troubleshooting, or general enquiries.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Link href="/Contact" className="theme-btn px-10 py-4 uppercase text-xs tracking-widest">
                            Talk To An Engineer
                        </Link>
                        <Link href="/Support" className="px-10 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-all text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                            View All Resources <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Connect Section Placeholder */}
            <div className="bg-[#02101c] py-24 px-6 md:px-12">
                <div className="max-w-7xl mx-auto border border-[#1e293b] rounded-[3rem] overflow-hidden relative group">
                    <div className="absolute inset-0 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700">
                        <Image src="/images/support/bg.png" alt="Connect" fill className="object-cover" />
                    </div>
                    <div className="relative z-10 p-12 md:p-24 bg-gradient-to-r from-[#02101c] via-[#02101c]/80 to-transparent">
                        <h2 className="text-3xl md:text-5xl font-bold mb-8">Connect <span className="text-[#8ed3e3]">With Us</span></h2>
                        <p className="text-gray-300 max-w-lg mb-12 text-lg">
                            Experience the future of industrial automation. Reach out for partnership or technical support.
                        </p>
                        <Link href="/Contact" className="theme-btn px-10 py-4 uppercase text-xs tracking-widest inline-block">
                            Get In Touch
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoTutorialsPage;
