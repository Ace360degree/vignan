"use client";

import React from 'react';
import Link from 'next/link';

const SupportAssistance = () => {
    return (
        <section className="bg-[#021b3a] py-24 px-6 md:px-12 font-outfit relative overflow-hidden border-t border-white/5 text-center">

            <div className="max-w-4xl mx-auto relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
                    Need <span className="text-[#8ed3e3]">Assistance?</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto font-medium leading-relaxed mb-12">
                    Our engineering team is here to support you with installation, firmware guidance, wiring help, and product configuration.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Link
                        href="/contact#contact-form"
                        className="theme-btn px-10 py-4 uppercase text-xs tracking-widest min-w-[240px]"
                    >
                        REQUEST SUPPORT
                    </Link>
                    <Link
                        href="/download-center"
                        className="px-10 py-4 border border-white/20 hover:border-white/40 rounded-full text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:bg-white/5 min-w-[240px]"
                    >
                        GO TO DOWNLOAD CENTER
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default SupportAssistance;
