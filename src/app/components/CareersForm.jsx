"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";
import { submitCareerApplication } from "@/lib/api";

const CareersForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        location: "",
        phone: "",
        email: "",
        designation: ""
    });
    const [resume, setResume] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'resume') {
            setResume(files[0]);
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (resume) data.append('resume', resume);

        try {
            await submitCareerApplication(data);

            Swal.fire({
                title: "Thank You!",
                text: "Your application has been received. Our HR team will review it and get back to you.",
                icon: "success",
                background: "#061629",
                color: "#fff",
                confirmButtonColor: "#06b6d4"
            }).then(() => {
                setFormData({
                    name: "",
                    location: "",
                    phone: "",
                    email: "",
                    designation: ""
                });
                setResume(null);
                e.target.reset();
            });
        } catch (error) {
            console.error("Submission error:", error);
            Swal.fire({
                title: "Error!",
                text: "Something went wrong. Please try again later.",
                icon: "error",
                background: "#061629",
                color: "#fff",
                confirmButtonColor: "#06b6d4"
            });
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <section className="relative w-full py-28 px-6 bg-gradient-to-b from-[#061629] via-[#071d33] to-[#061629] overflow-hidden font-outfit">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-cyan-500/10 blur-[180px]" />
            </div>

            <div className="relative max-w-4xl mx-auto text-center text-white">
                <p className="text-xs tracking-[0.3em] text-[#D4AF37] uppercase mb-4 font-bold">
                    CONNECT WITH US
                </p>

                <h2 className="text-3xl md:text-5xl font-bold mb-8">
                    Join <span className="text-[#8ed3e3]">Vignan Electronics</span>
                </h2>

                <p className="max-w-4xl mx-auto text-gray-300 text-sm md:text-base mb-14 leading-relaxed font-medium">
                    Don't see a suitable position? Send us your resume for future consideration.<br />
                    We are constantly looking for fresh graduates, visionaries, talented industry professionals, and leaders who thrive in a fast-paced, innovation-driven environment. If you are ready for challenging yet fulfilling career, connect with us today!
                </p>

                {/* Form Card */}
                <div className="relative mx-auto max-w-2xl rounded-3xl border border-cyan-300/30 bg-white/5 backdrop-blur-xl p-10 md:p-12 shadow-[0_0_50px_rgba(0,180,255,0.1)]">

                    <p className="text-[10px] md:text-xs tracking-[0.2em] text-cyan-100/60 mb-8 uppercase font-bold text-center">
                        LIVE DEMOS • EXHIBITIONS • EVENT MEETINGS • ON-SITE DISCUSSIONS
                    </p>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Top inputs */}
                        <div className="relative group">
                            <input
                                required
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                type="text"
                                placeholder="Your Name"
                                className="w-full bg-transparent border border-cyan-300/30 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#8ed3e3] focus:ring-2 focus:ring-[#8ed3e3]/20 transition shadow-[0_0_15px_rgba(142,211,227,0)] focus:shadow-[0_0_15px_rgba(142,211,227,0.2)]"
                            />
                        </div>
                        <div className="relative group">
                            <input
                                required
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                type="text"
                                placeholder="location"
                                className="w-full bg-transparent border border-cyan-300/30 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#8ed3e3] focus:ring-2 focus:ring-[#8ed3e3]/20 transition shadow-[0_0_15px_rgba(142,211,227,0)] focus:shadow-[0_0_15px_rgba(142,211,227,0.2)]"
                            />
                        </div>

                        <div className="relative group">
                            <input
                                required
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                type="text"
                                placeholder="Phone"
                                className="w-full bg-transparent border border-cyan-300/30 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#8ed3e3] focus:ring-2 focus:ring-[#8ed3e3]/20 transition shadow-[0_0_15px_rgba(142,211,227,0)] focus:shadow-[0_0_15px_rgba(142,211,227,0.2)]"
                            />
                        </div>
                        <div className="relative group">
                            <input
                                required
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                placeholder="Email"
                                className="w-full bg-transparent border border-cyan-300/30 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#8ed3e3] focus:ring-2 focus:ring-[#8ed3e3]/20 transition shadow-[0_0_15px_rgba(142,211,227,0)] focus:shadow-[0_0_15px_rgba(142,211,227,0.2)]"
                            />
                        </div>

                        {/* Full width inputs */}
                        <div className="md:col-span-2 relative group">
                            <input
                                required
                                name="designation"
                                value={formData.designation}
                                onChange={handleChange}
                                type="text"
                                placeholder="Designation"
                                className="w-full bg-transparent border border-cyan-300/30 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#8ed3e3] focus:ring-2 focus:ring-[#8ed3e3]/20 transition shadow-[0_0_15px_rgba(142,211,227,0)] focus:shadow-[0_0_15px_rgba(142,211,227,0.2)]"
                            />
                        </div>

                        <div className="md:col-span-2 relative group">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    placeholder={resume ? resume.name : "Upload Resume"}
                                    readOnly
                                    className="w-full bg-transparent border border-cyan-300/30 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none transition cursor-pointer"
                                />
                                <input
                                    type="file"
                                    name="resume"
                                    onChange={handleChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    accept=".pdf,.doc,.docx"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="md:col-span-2 mt-8">
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`theme-btn w-full py-4 tracking-[0.2em] text-sm font-bold uppercase ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? "Submitting..." : "submit"}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
};

export default CareersForm;
