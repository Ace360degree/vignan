"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FaCalendar, FaLocationDot, FaChevronLeft, FaShareNodes } from 'react-icons/fa6';
import Link from 'next/link';
import ProductAssistanceForm from '@/app/components/ProductAssistanceForm';

const EventInnerPage = () => {
    const { id } = useParams();
    const router = useRouter();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/events/${id}`);
                const data = await response.json();
                setEvent(data);
            } catch (error) {
                console.error("Error fetching event details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchEvent();
    }, [id]);

    if (loading) {
        return (
            <div className="bg-[#020b14] min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#8ed3e3]"></div>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="bg-[#020b14] min-h-screen flex flex-col items-center justify-center text-white">
                <h2 className="text-2xl font-bold mb-4">Event not found</h2>
                <Link href="/events-main" className="text-[#8ed3e3] hover:underline">Back to all events</Link>
            </div>
        );
    }

    return (
        <main className="bg-[#020b14] min-h-screen pt-32 relative overflow-hidden">
            {/* Background Grid & Gradient */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: `linear-gradient(#8ed3e3 1px, transparent 1px), linear-gradient(90deg, #8ed3e3 1px, transparent 1px)`,
                        backgroundSize: '80px 80px'
                    }}
                ></div>
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        background: 'radial-gradient(circle at 50% 0%, #0369a1 0%, transparent 50%)'
                    }}
                ></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                {/* Back Link */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 px-6 py-2 border border-slate-700 rounded-full text-slate-400 text-xs font-bold tracking-widest uppercase hover:text-white hover:border-[#8ed3e3] transition-all mb-12 group"
                >
                    <FaChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to all events
                </button>

                {/* Header Information */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        {event.title.split(' ')[0]} <span className="text-[#8ed3e3]">{event.title.split(' ').slice(1).join(' ')}</span>
                    </h1>
                    <div className="flex flex-wrap gap-6 text-slate-400 text-sm">
                        <div className="flex items-center gap-2">
                            <FaCalendar className="text-[#8ed3e3]" />
                            <span>{event.event_date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaLocationDot className="text-[#8ed3e3]" />
                            <span>{event.location_area}, {event.location_booth}</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="rounded-3xl overflow-hidden mb-16 border border-slate-800 shadow-2xl">
                    <img
                        src={event.image || "/images/events/hero-placeholder.jpg"}
                        alt={event.title}
                        className="w-full h-auto md:h-[600px] object-cover"
                    />
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
                    {/* Left Column: Details */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Event Overview */}
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6">Event Overview</h2>
                            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                                {event.overview || event.short_description}
                            </p>
                        </div>

                        {/* What We Presented */}
                        {event.presented && event.presented.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-6">What We Presented</h2>
                                <ul className="space-y-4">
                                    {event.presented.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-slate-400 text-sm md:text-base">
                                            <span className="text-[#8ed3e3] mt-1.5">•</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Key Takeaways */}
                        {event.takeaways && event.takeaways.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-6">Key Takeaways</h2>
                                <ul className="space-y-4">
                                    {event.takeaways.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-slate-400 text-sm md:text-base">
                                            <span className="text-[#8ed3e3] mt-1.5">•</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Sidebar Info */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32 bg-[#0a1926]/80 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 shadow-xl">
                            <h3 className="text-xl font-bold text-white mb-6">Event Details</h3>
                            <div className="space-y-4 text-slate-400 text-sm">
                                <div className="flex justify-between border-b border-slate-800 pb-3">
                                    <span>Category</span>
                                    <span className="text-white capitalize">{event.category}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-800 pb-3">
                                    <span>Area</span>
                                    <span className="text-white">{event.location_area}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-800 pb-3">
                                    <span>Booth</span>
                                    <span className="text-white">{event.location_booth}</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-800">
                                <p className="text-slate-500 text-[10px] uppercase tracking-widest mb-4">Share this Event:</p>
                                <button className="p-3 bg-[#020b14] border border-slate-800 rounded-full text-slate-400 hover:text-[#8ed3e3] hover:border-[#8ed3e3] transition-all">
                                    <FaShareNodes />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Showcased Products Section */}
                <section className="pt-24 border-t border-slate-800 relative mb-24">
                    <div className="text-center mb-16">
                        <div className="text-[#f59e0b] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
                            ON DISPLAY
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Showcased <span className="text-[#8ed3e3]">Products</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-[#020b14] border border-slate-800 rounded-2xl overflow-hidden group hover:border-[#8ed3e3]/30 transition-all duration-500">
                                <div className="aspect-video relative overflow-hidden">
                                    <img
                                        src={`/images/events/product-${i}.jpg`}
                                        alt="Product"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#020b14] to-transparent"></div>
                                </div>
                                <div className="p-6">
                                    <h4 className="text-white font-bold mb-3 group-hover:text-[#8ed3e3] transition-colors text-sm md:text-base">
                                        {i === 1 ? "The Role of IoT in Modern Factory Automation" : i === 2 ? "How Automation Improves Operational Efficiency" : "Firmware Updates: Why They Matter More Than You Think"}
                                    </h4>
                                    <p className="text-slate-500 text-xs leading-relaxed">
                                        Explore how our advanced controllers integrate seamlessly with IoT platforms for real-time monitoring.
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Blue grid lines behind Products for effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 z-[-1] opacity-20"
                        style={{
                            backgroundImage: `linear-gradient(#8ed3e3 1px, transparent 1px), linear-gradient(90deg, #8ed3e3 1px, transparent 1px)`,
                            backgroundSize: '40px 40px'
                        }}
                    ></div>
                </section>

                {/* Reusable Contact Form Section (Now at the very end) */}

            </div>
            <div >
                <ProductAssistanceForm
                    badge="CONNECT WITH US"
                    title={<>Missed Us at <span className="text-[#8ed3e3]">the Event?</span></>}
                    subtitle="You can still explore our technologies or schedule a demo with our engineers."
                    formTitle="LIVE DEMOS • EXHIBITIONS • EVENT MEETINGS • ON-SITE DISCUSSIONS"
                    mainBtnText="Request a demo"
                    secondaryBtnText="DOWNLOAD BROCHURE"
                />
            </div>
        </main>

    );
};

export default EventInnerPage;
