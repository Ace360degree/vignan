"use client";

import React from "react";
import { FaDesktop, FaMicrochip, FaSync, FaWifi } from "react-icons/fa";

const SolutionsEngineeringSection = () => {
    return (
        <section className="bg-[#02101c] py-20 px-6 md:px-12 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Side: Content */}
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight font-outfit">
                        Engineering Solutions <br />
                        <span className="text-[#8ed3e3]">Built for Modern Manufacturing</span>
                    </h2>

                    <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                        <p>
                            With decades of experience in the automation domain, Vignan Electronics delivers robust control technologies that simplify complex industrial operations.
                        </p>
                        <p>
                            Our solutions are purpose-built for demanding environments and engineered to integrate seamlessly with new as well as legacy machinery.
                        </p>
                        <p>
                            From custom HMI development to embedded system design and retrofit automation, our capabilities empower OEMs to bring smarter, faster, and more efficient machines to market.
                        </p>
                    </div>
                </div>

                {/* Right Side: Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Card 1: Custom HMI */}
                    <div className="group border-[3px] border-[#1e3a56] rounded-2xl p-8 hover:border-[#8ed3e3] hover:shadow-[0_0_20px_rgba(142,211,227,0.15)] transition-all duration-300 bg-[#031525]">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 p-4 rounded-xl bg-[#0c2e4e] text-[#8ed3e3] group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-colors duration-300">
                                <FaDesktop size={40} />
                            </div>
                            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-2">
                                Custom HMI
                            </h3>
                            <p className="text-gray-400 text-xs">
                                Intuitive Machine Interfaces
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Embedded Systems */}
                    <div className="group border-[3px] border-[#1e3a56] rounded-2xl p-8 hover:border-[#8ed3e3] hover:shadow-[0_0_20px_rgba(142,211,227,0.15)] transition-all duration-300 bg-[#031525]">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 p-4 rounded-xl bg-[#0c2e4e] text-[#8ed3e3] group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-colors duration-300">
                                <FaMicrochip size={40} />
                            </div>
                            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-2">
                                Embedded Systems
                            </h3>
                            <p className="text-gray-400 text-xs">
                                Reliable Control Electronics
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Retrofit */}
                    <div className="group border-[3px] border-[#1e3a56] rounded-2xl p-8 hover:border-[#8ed3e3] hover:shadow-[0_0_20px_rgba(142,211,227,0.15)] transition-all duration-300 bg-[#031525]">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 p-4 rounded-xl bg-[#0c2e4e] text-[#8ed3e3] group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-colors duration-300">
                                <FaSync size={40} />
                            </div>
                            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-2">
                                Retrofit
                            </h3>
                            <p className="text-gray-400 text-xs">
                                Modernizing Legacy Machines
                            </p>
                        </div>
                    </div>

                    {/* Card 4: IoT-Driven Upgrades */}
                    <div className="group border-[3px] border-[#1e3a56] rounded-2xl p-8 hover:border-[#8ed3e3] hover:shadow-[0_0_20px_rgba(142,211,227,0.15)] transition-all duration-300 bg-[#031525]">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 p-4 rounded-xl bg-[#0c2e4e] text-[#8ed3e3] group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-colors duration-300">
                                <FaWifi size={40} />
                            </div>
                            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-2">
                                IoT-Driven Upgrades
                            </h3>
                            <p className="text-gray-400 text-xs">
                                Connected, Data-Ready Systems
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SolutionsEngineeringSection;
