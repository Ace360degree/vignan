"use client";

import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { FaEnvelope, FaPhoneAlt, FaPaperPlane, FaUser, FaGlobe, FaAlignLeft } from "react-icons/fa";
import Swal from "sweetalert2";

const DemoFormModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        requirement_details: "",
        website_address: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/appointments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                Swal.fire({
                    title: "Success!",
                    text: "Your request has been submitted. Opening scheduling link...",
                    icon: "success",
                    background: "#0a1622",
                    color: "#fff",
                    confirmButtonColor: "#8ed3e3",
                    timer: 2000,
                    timerProgressBar: true,
                    showConfirmButton: false
                }).then(() => {
                    // Open Calendly in a new tab
                    window.open("https://calendly.com/shankara-hospital", "_blank");
                    onClose();
                });
            } else {
                Swal.fire({
                    title: "Error!",
                    text: "Submission failed. Please try again.",
                    icon: "error",
                    background: "#0a1622",
                    color: "#fff",
                    confirmButtonColor: "#8ed3e3"
                });
            }
        } catch (error) {
            console.error("Submission error:", error);
            Swal.fire({
                title: "Error!",
                text: "Network error. Please check your connection.",
                icon: "error",
                background: "#0a1622",
                color: "#fff",
                confirmButtonColor: "#8ed3e3"
            });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="absolute top-full right-0 mt-4 z-[100] w-[360px] bg-[#0a1622] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden animate-fade-down animate-duration-200">
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div>
                    <h2 className="text-lg font-bold text-white font-outfit">Request a Demo</h2>
                    <p className="text-white/40 text-[10px] mt-0.5">Please fill your details</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-1.5 hover:bg-white/10 rounded-full text-white/30 hover:text-white transition-all"
                >
                    <IoClose size={18} />
                </button>
            </div>

            {/* Form */}
            <div className="p-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Field */}
                    <div className="space-y-1">
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-widest pl-1">
                            Full Name*
                        </label>
                        <div className="relative">
                            <input
                                required
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-9 py-2.5 text-xs text-white outline-none focus:border-cyan-500/50 transition-all"
                            />
                            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-white/10 text-[10px]" />
                        </div>
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1">
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-widest pl-1">
                            Business Email*
                        </label>
                        <div className="relative">
                            <input
                                required
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@company.com"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-9 py-2.5 text-xs text-white outline-none focus:border-cyan-500/50 transition-all"
                            />
                            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-white/10 text-[10px]" />
                        </div>
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-1">
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-widest pl-1">
                            Phone Number*
                        </label>
                        <div className="relative">
                            <input
                                required
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+1 234 567 8900"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-9 py-2.5 text-xs text-white outline-none focus:border-cyan-500/50 transition-all"
                            />
                            <FaPhoneAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-white/10 text-[10px]" />
                        </div>
                    </div>

                    {/* Website Address */}
                    <div className="space-y-1">
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-widest pl-1">
                            Website Address
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                name="website_address"
                                value={formData.website_address}
                                onChange={handleChange}
                                placeholder="https://yourcompany.com"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-9 py-2.5 text-xs text-white outline-none focus:border-cyan-500/50 transition-all"
                            />
                            <FaGlobe className="absolute left-3 top-1/2 -translate-y-1/2 text-white/10 text-[10px]" />
                        </div>
                    </div>

                    {/* Requirement Details */}
                    <div className="space-y-1">
                        <label className="text-[9px] font-bold text-white/30 uppercase tracking-widest pl-1">
                            Requirement Details
                        </label>
                        <div className="relative">
                            <textarea
                                name="requirement_details"
                                value={formData.requirement_details}
                                onChange={handleChange}
                                placeholder="Briefly describe your requirements..."
                                rows="3"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-9 py-2.5 text-xs text-white outline-none focus:border-cyan-500/50 transition-all resize-none"
                            ></textarea>
                            <FaAlignLeft className="absolute left-3 top-3 text-white/10 text-[10px]" />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#8ed3e3] hover:bg-[#a5e1ef] text-[#021B3A] font-bold py-3.5 rounded-xl transition-all shadow-[0_8px_20px_rgba(142,211,227,0.2)] mt-2 text-xs flex items-center justify-center gap-2"
                    >
                        Confirm Appointment <FaPaperPlane size={12} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default DemoFormModal;
