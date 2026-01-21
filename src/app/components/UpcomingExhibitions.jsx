"use client";

import React, { useEffect, useState } from 'react';
import { FaCalendar, FaLocationDot } from 'react-icons/fa6';

const UpcomingExhibitions = () => {
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/events');
                const data = await response.json();
                // Filter for upcoming events
                setUpcomingEvents(data.filter(e => e.category === 'upcoming'));
            } catch (error) {
                console.error("Error fetching upcoming events:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading || upcomingEvents.length === 0) return null;

    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="text-[#f59e0b] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
                        COMING UP
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Upcoming <span className="text-[#8ed3e3]">Exhibitions</span>
                    </h2>
                    <p className="text-slate-400 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
                        STAY UPDATED ON WHERE VIGNAN WILL EXHIBIT NEXT, MEET OUR EXPERTS, EXPLORE OUR SOLUTIONS, AND SEE OUR CONTROLLERS IN ACTION.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {upcomingEvents.map((event) => (
                        <div
                            key={event.id}
                            className="bg-[#02101c] border border-slate-800 rounded-2xl p-8 hover:border-[#8ed3e3]/50 transition-all duration-300 group flex flex-col h-full"
                        >
                            {/* Status Badge */}
                            <div className="bg-[#0369a1] text-white text-[10px] font-bold px-4 py-1 rounded-full w-fit mb-6 tracking-wider uppercase">
                                Confirmed
                            </div>

                            <h3 className="text-xl font-bold text-white mb-8 group-hover:text-[#8ed3e3] transition-colors min-h-[3rem]">
                                {event.title}
                            </h3>

                            <div className="space-y-4 mt-auto">
                                <div className="flex items-center gap-3 text-slate-400 text-sm">
                                    <FaCalendar className="text-[#8ed3e3] shrink-0" />
                                    <span>{event.event_date}</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-400 text-sm">
                                    <FaLocationDot className="text-[#8ed3e3] shrink-0" />
                                    <span>{event.location_area}</span>
                                </div>
                                <div className="text-slate-500 text-xs ml-8 uppercase tracking-widest">
                                    {event.location_booth}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UpcomingExhibitions;
