"use client";

import React, { useEffect, useState } from 'react';
import { FaCalendar, FaLocationDot } from 'react-icons/fa6';
import Link from 'next/link';

const EventHighlights = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/events');
                const data = await response.json();
                setEvents(data);
            } catch (error) {
                console.error("Error fetching events:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) {
        return (
            <section className="bg-[#02101c] py-24 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#8ed3e3] mx-auto"></div>
            </section>
        );
    }

    return (
        <section className="bg-[#020b14] py-24 px-6 md:px-12 relative overflow-hidden" id="gallery">
            {/* Background Grid & Gradient */}
            <div className="absolute inset-0 z-0">
                {/* Grid Overlay */}
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage: `linear-gradient(#8ed3e3 1px, transparent 1px), linear-gradient(90deg, #8ed3e3 1px, transparent 1px)`,
                        backgroundSize: '60px 60px'
                    }}
                ></div>

                {/* Radial Glow */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        background: 'radial-gradient(circle at 50% 50%, #0369a1 0%, transparent 70%)'
                    }}
                ></div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="text-[#f59e0b] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
                        EXPO GALLERY
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Event <span className="text-[#8ed3e3]">Highlights</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed uppercase tracking-widest">
                        explore vignan's presence at major automation and manufacturing expos across india and the world.
                    </p>
                </div>

                {/* Events list */}
                <div className="space-y-12">
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className="flex flex-col md:flex-row bg-[#020b14] border border-slate-800 rounded-3xl overflow-hidden hover:border-[#8ed3e3]/50 transition-all duration-500 group shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(142,211,227,0.15)]"
                        >
                            {/* Image Part */}
                            <div className="md:w-5/12 relative aspect-[4/3] md:aspect-auto">
                                <img
                                    src={event.image || "/images/events/placeholder.jpg"}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                            </div>

                            {/* Content Part */}
                            <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center relative">
                                {/* Category Badge */}
                                <div className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-6 w-fit ${event.category === 'upcoming'
                                    ? 'bg-[#0369a1] text-white'
                                    : 'bg-slate-800 text-slate-300'
                                    }`}>
                                    {event.category === 'upcoming' ? 'Upcoming' : 'Past Event'}
                                </div>

                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 group-hover:text-[#8ed3e3] transition-colors">
                                    {event.title}
                                </h3>

                                {/* Meta Info */}
                                <div className="flex flex-wrap gap-6 mb-8 text-slate-400 text-sm">
                                    <div className="flex items-center gap-2">
                                        <FaCalendar className="text-[#8ed3e3]" />
                                        <span>{event.event_date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaLocationDot className="text-[#8ed3e3]" />
                                        <span>{event.location_area}, India <span className="text-slate-600 mx-1">|</span> {event.location_booth}</span>
                                    </div>
                                </div>

                                <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-10 max-w-xl">
                                    {event.short_description}
                                </p>

                                {event.category === 'past' ? (
                                    <Link
                                        href={`/events/${event.id}`}
                                        className="group/btn relative inline-flex items-center gap-2 px-8 py-3 rounded-full overflow-hidden transition-all duration-300 w-fit"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-[#0369a1] to-[#8ed3e3] opacity-80 group-hover/btn:opacity-100 transition-opacity"></div>
                                        <span className="relative text-white font-bold text-xs tracking-widest uppercase">Learn More</span>
                                    </Link>
                                ) : (
                                    <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-8 py-3 rounded-full w-fit opacity-50 cursor-not-allowed">
                                        <span className="text-white font-bold text-xs tracking-widest uppercase">Coming Soon</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventHighlights;
