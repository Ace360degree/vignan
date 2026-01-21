"use client";

import React from 'react';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import ServiceCentersGrid from '../../components/ServiceCentersGrid';
import ServiceCentersBenefits from '../../components/ServiceCentersBenefits';
import SupportAssistance from '../../components/SupportAssistance';

const ServiceCentersPage = () => {
    return (
        <div className="font-outfit bg-[#071424] min-h-screen relative">
            {/* HER0 SECTION - Custom Grid Theme (No Image) */}
            <section className="relative pt-40 pb-20 px-6 md:px-12 overflow-hidden border-b border-blue-900/20">
                {/* TECHNICAL GRID BACKGROUND */}
                <div
                    className="absolute inset-0 opacity-30 pointer-events-none"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, rgba(142,211,227,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(142,211,227,0.15) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* Subtle blue glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    {/* Back Button */}
                    <div className="mb-12">
                        <Link
                            href="/Support"
                            className="inline-flex items-center gap-2 px-6 py-2.5 border border-white/20 rounded-full hover:bg-white/5 transition-all text-[11px] font-bold uppercase tracking-widest text-gray-300 hover:text-white group bg-[#0a1a2a]/40 backdrop-blur-md"
                        >
                            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> BACK TO SUPPORT & RESOURCES
                        </Link>
                    </div>

                    <div className="max-w-4xl">
                        <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.4em] mb-6">
                            AUTHORIZED LOCATIONS
                        </p>
                        <h1 className="text-5xl md:text-7xl font-bold mb-10 text-white tracking-tight">
                            Service <span className="text-[#8ed3e3]">Centers</span>
                        </h1>
                        <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed max-w-3xl">
                            Vignan Electronics Provides Dependable After-Sales Support Through Authorized Regional Service Centers Across India. Our Technicians Offer Repair Assistance, Controller Replacement, Wiring Correction, And Upgrade Support For Both New And Legacy Systems.
                        </p>
                    </div>
                </div>
            </section>

            {/* Content Sections */}
            <ServiceCentersGrid />

            <ServiceCentersBenefits />

            {/* Assistance CTA section */}
            <div className="bg-[#021b3a]  py-24 px-6 md:px-12 border-t border-blue-900/20">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">Need <span className="text-[#8ed3e3]">Assistance?</span></h2>
                    <p className="text-gray-400 mb-12 text-lg font-medium leading-relaxed">
                        Submit your inquiry request and our engineers will back to you.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                        <Link
                            href="/contact#contact-form"
                            className="theme-btn px-10 py-4 uppercase text-xs tracking-widest min-w-[240px]"
                        >
                            REQUEST SUPPORT
                        </Link>
                        <Link
                            href="/Support/tutorials"
                            className="px-10 py-4 border border-white/20 hover:border-white/40 rounded-full text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:bg-white/5 min-w-[240px] flex items-center justify-center gap-2"
                        >
                            WATCH TUTORIALS
                        </Link>
                    </div>
                </div>
            </div>

            {/* Added spacing at the bottom to match reference flow */}
        </div>
    );
};

export default ServiceCentersPage;
