"use client";

import React from "react";

const specs = [
    {
        type: "Proportional Amplifier",
        channels: "2",
        input: "24VDC",
        output: "24VDC, 3A",
        control: "PWM / Linear",
    },
    {
        type: "Relay Card",
        channels: "8",
        input: "24VDC",
        output: "Up To 240VAC, 10A",
        control: "ON/OFF Switching",
    },
    {
        type: "Transistor Card",
        channels: "8",
        input: "24VDC",
        output: "24VDC, 2A",
        control: "Current Driver",
    },
    {
        type: "Triac Card",
        channels: "8",
        input: "24VDC",
        output: "230VAC, 5-10A",
        control: "High-frequency Switching",
    },
];

const DriverCardsApplicationsTable = () => {
    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.4em] uppercase mb-4">
                        POPULAR APPLICATIONS
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Retrofit <span className="text-[#8ed3e3]">Applications</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Our retrofit solutions are commonly used across various industrial applications.
                    </p>
                </div>

                {/* Table Container */}
                <div className="relative rounded-[2rem] border border-blue-900/30 overflow-hidden bg-[#051625]/60 backdrop-blur-xl shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="border-b border-blue-900/50">
                                    <th className="px-8 py-8 text-[#8ed3e3] font-bold text-xs uppercase tracking-[0.2em]">
                                        DRIVER TYPE
                                    </th>
                                    <th className="px-8 py-8 text-[#8ed3e3] font-bold text-xs uppercase tracking-[0.2em] text-center">
                                        CHANNELS
                                    </th>
                                    <th className="px-8 py-8 text-[#8ed3e3] font-bold text-xs uppercase tracking-[0.2em] text-center">
                                        INPUT SUPPLY
                                    </th>
                                    <th className="px-8 py-8 text-[#8ed3e3] font-bold text-xs uppercase tracking-[0.2em] text-center">
                                        OUTPUT RATING
                                    </th>
                                    <th className="px-8 py-8 text-[#8ed3e3] font-bold text-xs uppercase tracking-[0.2em] text-center">
                                        CONTROL TYPE
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {specs.map((item, index) => (
                                    <tr
                                        key={index}
                                        className="border-b border-blue-900/30 hover:bg-blue-500/5 transition-colors duration-200"
                                    >
                                        <td className="px-8 py-7 text-white font-bold text-sm md:text-base font-outfit">
                                            {item.type}
                                        </td>
                                        <td className="px-8 py-7 text-gray-300 text-sm text-center">
                                            {item.channels}
                                        </td>
                                        <td className="px-8 py-7 text-gray-300 text-sm text-center">
                                            {item.input}
                                        </td>
                                        <td className="px-8 py-7 text-gray-300 text-sm text-center whitespace-nowrap">
                                            {item.output}
                                        </td>
                                        <td className="px-8 py-7 text-center">
                                            <span className="inline-block px-6 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] md:text-[11px] font-bold uppercase tracking-wider">
                                                {item.control}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DriverCardsApplicationsTable;
