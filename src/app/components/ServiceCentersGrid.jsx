"use client";

import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';

const ServiceCentersGrid = () => {
    const mainOffices = [
        {
            city: "Mumbai",
            type: "Head Office",
            address: "F-36, Maral Nand Dham Ind. Estate, Maral-Maroshi Road, Maral, Andheri (E), Mumbai - 400059, Maharashtra, India.",
            phones: ["+91 9820953762", "+91 022 40030193"],
            email: "info@vignanelectronics.com",
            mapLink: "https://www.google.com/maps?cid=6729018182797856801&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAEYASAB&hl=en&gl=IN&source=embed"
        },
        {
            city: "Chennai",
            type: "Chennai Office",
            address: "No. 10/1, 2nd Floor, Anna Salai, Chennai - 600002.",
            phones: ["+91 9969615052", "+91 9841314874"],
            email: "info@vignanelectronics.com",
            mapLink: "#"
        },
        {
            city: "Bangalore",
            type: "Bangalore Office",
            address: "No. 12, 1st Cross, Hebbal Extension, Bangalore - 560024.",
            phones: ["+91 9845139573"],
            email: "info@vignanelectronics.com",
            mapLink: "#"
        }
    ];

    const branchOffices = [
        {
            city: "Kerala",
            type: "Kerala Office",
            address: "Kerala, India",
            phones: ["+91 9820953762"],
            email: "info@vignanelectronics.com"
        },
        {
            city: "Ahmedabad",
            type: "Ahmedabad Office",
            address: "Ahmedabad, India",
            phones: ["+91 9820953762"],
            email: "info@vignanelectronics.com"
        },
        {
            city: "Hyderabad",
            type: "Hyderabad Office",
            address: "Hyderabad, India",
            phones: ["+91 8332060883"],
            email: "info@vignanelectronics.com"
        }
    ];

    return (
        <section className="bg-[#071424] py-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            {/* TECHNICAL GRID BACKGROUND */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(142,211,227,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(142,211,227,0.1) 1px, transparent 1px)",
                    backgroundSize: "80px 80px",
                }}
            />

            {/* Radial Gradient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-500/10 blur-[160px] rounded-full pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                        LOCATIONS
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                        Service <span className="text-[#8ed3e3]">Centers</span>
                    </h2>
                    <p className="text-gray-400 max-w-4xl mx-auto font-medium leading-relaxed text-center">
                        Vignan Electronics Provides Dependable After-Sales Support Through Authorized Regional Service Centers Across India. Our Technicians Offer Repair Assistance, Controller Replacement, Wiring Correction, And Upgrade Support For Both New And Legacy Systems.
                    </p>
                </div>

                {/* Offices Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...mainOffices, ...branchOffices].map((office, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0a1a2a]/40 backdrop-blur-md border border-blue-900/30 rounded-2xl p-8 hover:border-[#8ed3e3]/40 transition-all duration-500 group flex flex-col"
                        >
                            <h3 className="text-lg font-bold text-white mb-6">
                                {office.city} Office
                            </h3>

                            <div className="space-y-4 mb-8 flex-grow">
                                <div className="flex gap-4">
                                    <FaMapMarkerAlt className="text-[#8ed3e3] shrink-0 mt-1 text-sm" />
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {office.address}
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    {office.phones.map((phone, pIdx) => (
                                        <div key={pIdx} className="flex items-center gap-4 text-gray-400">
                                            <FaPhoneAlt className="text-[#8ed3e3] text-xs" />
                                            <span className="text-sm font-medium tracking-wider">{phone}</span>
                                        </div>
                                    ))}
                                </div>

                                {office.email && (
                                    <div className="flex items-center gap-4 text-gray-400">
                                        <FaEnvelope className="text-[#8ed3e3] text-xs" />
                                        <span className="text-sm font-medium truncate">{office.email}</span>
                                    </div>
                                )}
                            </div>

                            {office.mapLink && (
                                <div className="mt-auto pt-6 border-t border-blue-900/20">
                                    <a
                                        href={office.mapLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#8ed3e3] text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors"
                                    >
                                        Open map <FaExternalLinkAlt className="text-[9px]" />
                                    </a>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceCentersGrid;
