"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaMapMarkerAlt, FaClock, FaBriefcase, FaGraduationCap, FaChevronLeft } from "react-icons/fa";
import Link from "next/link";

const CareerDetailsPage = () => {
    const { id } = useParams();
    const router = useRouter();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/careers/${id}`);
                const data = await response.json();
                setJob(data);
            } catch (error) {
                console.error("Error fetching job details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchJob();
    }, [id]);

    if (loading) {
        return (
            <div className="bg-[#02101c] min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#8ed3e3]"></div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="bg-[#02101c] min-h-screen flex flex-col items-center justify-center text-white">
                <h2 className="text-2xl font-bold mb-4">Job position not found</h2>
                <Link href="/careers" className="text-[#8ed3e3] hover:underline">Back to all jobs</Link>
            </div>
        );
    }

    return (
        <main className="bg-[#02101c] min-h-screen pt-32 pb-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(#8ed3e3 1px, transparent 1px), linear-gradient(90deg, #8ed3e3 1px, transparent 1px)`,
                        backgroundSize: '100px 100px'
                    }}
                ></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] -translate-y-1/2 translate-x-1/2 rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Back Button */}
                <button
                    onClick={() => router.push('/careers')}
                    className="flex items-center gap-2 px-6 py-2 border border-[#1e293b] rounded-full text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase hover:text-white hover:border-[#8ed3e3]/50 transition-all mb-12 group"
                >
                    <FaChevronLeft className="text-[10px] group-hover:-translate-x-1 transition-transform" />
                    BACK TO ALL JOBS
                </button>

                {/* Job Header */}
                <div className="mb-16">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
                        {job.job_title}
                    </h1>

                    {/* Info Bar */}
                    <div className="flex flex-wrap gap-8 text-gray-400 text-sm">
                        <div className="flex items-center gap-2.5">
                            <FaMapMarkerAlt className="text-[#8ed3e3]/70" />
                            <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <div className="w-5 h-5 rounded bg-[#1e293b] flex items-center justify-center">
                                <span className="text-[#8ed3e3] text-[10px]">🏢</span>
                            </div>
                            <span>{job.category}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <FaBriefcase className="text-[#8ed3e3]/70" />
                            <span>{job.experience}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <FaClock className="text-[#8ed3e3]/70" />
                            <span>{job.time_scheme}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-16">
                        {/* About The Role */}
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">About The Role</h2>
                            <p className="text-gray-400 leading-relaxed font-medium">
                                {job.about_role}
                            </p>
                        </section>

                        {/* Key Responsibilities */}
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Key Responsibilities</h2>
                            <ul className="space-y-4">
                                {Array.isArray(job.key_responsibilities) && job.key_responsibilities.map((item, idx) => (
                                    <li key={idx} className="text-gray-400 leading-relaxed font-medium">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Technical Skills */}
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Technical Skills Required</h2>
                            <ul className="space-y-4 list-disc list-inside">
                                {Array.isArray(job.technical_skills) && job.technical_skills.map((item, idx) => (
                                    <li key={idx} className="text-gray-400 leading-relaxed font-medium marker:text-[#8ed3e3]">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Soft Skills */}
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Soft Skills</h2>
                            <ul className="space-y-4 list-disc list-inside">
                                {Array.isArray(job.soft_skills) && job.soft_skills.map((item, idx) => (
                                    <li key={idx} className="text-gray-400 leading-relaxed font-medium marker:text-[#8ed3e3]">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Why Join */}
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Why Join Vignan Electronics?</h2>
                            <ul className="space-y-4 list-disc list-inside">
                                {Array.isArray(job.why_join_us) && job.why_join_us.map((item, idx) => (
                                    <li key={idx} className="text-gray-400 leading-relaxed font-medium marker:text-[#8ed3e3]">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    {/* Sidebar: Apply Now Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32 bg-[#0a1a2a]/60 backdrop-blur-md border border-[#1e293b] rounded-3xl p-8 shadow-[0_0_40px_rgba(0,180,255,0.05)]">
                            <h3 className="text-2xl font-bold text-white mb-4">Ready To Apply?</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-8">
                                We'd Love To Hear From You. Share Your Resume And A Brief Introduction.
                            </p>

                            <button className="theme-btn w-full py-4 tracking-[0.2em] text-sm font-bold uppercase mb-6">
                                submit
                            </button>

                            <p className="text-center text-gray-500 text-[10px] md:text-xs">
                                or email directly at: <a href="mailto:career@vignanelectronics.com" className="text-[#8ed3e3] hover:underline">career@vignanelectronics.com</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CareerDetailsPage;
