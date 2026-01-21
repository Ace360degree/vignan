"use client";

import { FaMapMarkerAlt, FaClock } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";

const CareersOpenPositions = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/careers");
                const data = await response.json();
                setJobs(data);
            } catch (error) {
                console.error("Error fetching jobs:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    if (loading) {
        return (
            <section className="bg-[#02101c] py-32 flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#8ed3e3]"></div>
            </section>
        );
    }

    return (
        <section id="open-positions" className="bg-[#02101c] text-white py-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Header */}
                <div className="text-center mb-16 underline-offset-8">
                    <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                        CAREERS
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Open <span className="text-[#8ed3e3]">Positions</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
                        we are always looking for enthusiastic and skilled individuals who want to shape the future of embedded systems and industrial automation.
                    </p>
                </div>

                {/* Job Listings */}
                <div className="w-full max-w-4xl space-y-6">
                    {jobs.map((job) => (
                        <div
                            key={job.id}
                            className="group relative bg-[#0a1a2a]/40 border border-[#1e293b] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-[#8ed3e3]/50 transition-all duration-300"
                        >
                            <div className="text-center md:text-left flex-1">
                                <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-[#8ed3e3] transition-colors">
                                    {job.job_title}
                                </h3>
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-gray-400 text-sm">
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-[#8ed3e3]/70" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaClock className="text-[#8ed3e3]/70" />
                                        <span>{job.time_scheme}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-shrink-0">
                                <Link href={`/careers/${job.id}`} className="relative block overflow-hidden px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase text-white transition-all duration-300 group/btn">
                                    {/* Gradient Background */}
                                    <div className="absolute inset-0 bg-[linear-gradient(90deg,#2974B3_0%,#68ADCE_63%,#97D0DA_82%,#FFB07B_100%)]"></div>

                                    {/* Button Text */}
                                    <span className="relative z-10">APPLY NOW</span>

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CareersOpenPositions;
