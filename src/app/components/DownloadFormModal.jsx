"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FaFileDownload } from "react-icons/fa";
import Swal from "sweetalert2";
import { trackDownload } from "@/lib/api";

const DownloadFormModal = ({ isOpen, onClose, download, onSubmitSuccess }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        country: "",
        company: "",
        agreed: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await trackDownload({
                ...formData,
                download_name: download.name
            });

            // Show SweetAlert
            Swal.fire({
                title: 'Thank You!',
                text: 'Your document is being prepared for download.',
                icon: 'success',
                background: '#0a1622',
                color: '#fff',
                confirmButtonColor: '#06b6d4',
                timer: 3000,
                timerProgressBar: true,
                showConfirmButton: false
            }).then(() => {
                // Trigger success to open file and close modal
                onSubmitSuccess();
            });
        } catch (error) {
            console.error("Download tracking error:", error);
            // Even if tracking fails, we might want to let them download, but let's show an error for now
            Swal.fire({
                title: 'Error!',
                text: 'Something went wrong. Please try again.',
                icon: 'error',
                background: '#0a1622',
                color: '#fff',
                confirmButtonColor: '#06b6d4'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-md"
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="relative w-full max-w-lg bg-[#0a1622] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                >
                    {/* Header */}
                    <div className="p-8 pb-4 flex items-start justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-white font-outfit mb-2">Download</h2>
                            <p className="text-white/50 text-sm leading-relaxed">
                                Please submit this form and the resource will be available to you.
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40 hover:bg-white/10 hover:text-white transition-all"
                        >
                            <IoClose size={24} />
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-8 pt-4 space-y-6">
                        {/* Name Field */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">
                                Name*
                            </label>
                            <input
                                required
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className="w-full bg-[#030d16] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder:text-white/20 focus:border-cyan-500/50 outline-none transition-all shadow-inner focus:ring-1 focus:ring-cyan-500/20"
                            />
                        </div>

                        {/* Email Field */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">
                                Business E-mail*
                            </label>
                            <input
                                required
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="E-mail"
                                className="w-full bg-[#030d16] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder:text-white/20 focus:border-cyan-500/50 outline-none transition-all shadow-inner focus:ring-1 focus:ring-cyan-500/20"
                            />
                        </div>

                        {/* Grid for Country and Company */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">
                                    Country/Region*
                                </label>
                                <select
                                    required
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="w-full bg-[#030d16] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-cyan-500/50 outline-none transition-all shadow-inner appearance-none custom-select"
                                >
                                    <option value="" disabled>Select or type</option>
                                    <option value="India">India</option>
                                    <option value="USA">USA</option>
                                    <option value="UK">UK</option>
                                    <option value="UAE">UAE</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">
                                    Company name*
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Company name"
                                    className="w-full bg-[#030d16] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder:text-white/20 focus:border-cyan-500/50 outline-none transition-all shadow-inner focus:ring-1 focus:ring-cyan-500/20"
                                />
                            </div>
                        </div>

                        {/* Privacy Policy */}
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input
                                required
                                type="checkbox"
                                name="agreed"
                                checked={formData.agreed}
                                onChange={handleChange}
                                className="hidden"
                            />
                            <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${formData.agreed ? 'bg-cyan-500 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'border-white/20 bg-[#030d16]'}`}>
                                {formData.agreed && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors">
                                I have read and I agree to the terms of the <span className="text-cyan-400 hover:underline">Privacy policy</span>
                            </span>
                        </label>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 shadow-[0_8px_30px_rgb(6,182,212,0.3)] mt-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {isSubmitting ? "PREPARING..." : "Submit"} <FaFileDownload size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default DownloadFormModal;
