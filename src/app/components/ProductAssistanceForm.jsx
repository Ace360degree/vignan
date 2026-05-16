"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";
import { submitProductAssistance } from "@/lib/api";

const ProductAssistanceForm = ({
    badge = "Get Assistance",
    title = <>Need help choosing the <span className="text-[#8ed3e3]">right controller?</span></>,
    subtitle = "Whether you're upgrading a legacy machine or specifying a controller for a new project, our engineers can guide you to the perfect solution.",
    showControllerSelect = false,
    formTitle = "REQUEST A QUOTE",
    mainBtnText = "Submit Enquiry",
    secondaryBtnText = null,
    selectPlaceholder = "Machine Type",
    selectOptions = [
        "Injection Molding Machine",
        "Blow Molding Machine",
        "Packaging Machine",
        "Other"
    ]
}) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        phone: "",
        email: "",
        machineType: "",
        controller: "",
        solution: "",
        message: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await submitProductAssistance(formData);

            Swal.fire({
                title: 'Thank You!',
                text: 'Your enquiry has been successfully submitted. Our team will contact you shortly.',
                icon: 'success',
                background: '#061629',
                color: '#fff',
                confirmButtonColor: '#06b6d4'
            }).then(() => {
                // Reset form
                setFormData({
                    name: "",
                    company: "",
                    phone: "",
                    email: "",
                    machineType: "",
                    controller: "",
                    solution: "",
                    message: ""
                });
                e.target.reset();
            });
        } catch (error) {
            console.error("Submission error:", error);
            Swal.fire({
                title: 'Error!',
                text: 'Something went wrong. Please try again later.',
                icon: 'error',
                background: '#061629',
                color: '#fff',
                confirmButtonColor: '#06b6d4'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="request-quote" className="relative w-full py-28 px-6 bg-gradient-to-b from-[#061629] via-[#071d33] to-[#061629] overflow-hidden">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-cyan-500/10 blur-[180px]" />
            </div>

            <div className="relative max-w-4xl mx-auto text-center text-white">
                <p className="text-xs tracking-widest text-yellow-400 uppercase mb-4">
                    {badge}
                </p>

                <h2 className="text-3xl md:text-4xl font-outfit font-semibold mb-6">
                    {title}
                </h2>

                <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base mb-14">
                    {subtitle}
                </p>

                {/* Form Card */}
                <div className="relative mx-auto max-w-xl rounded-2xl border border-cyan-300/50 bg-white/5 backdrop-blur-xl p-8 md:p-10 shadow-[0_0_40px_rgba(0,180,255,0.15)]">

                    <h3 className="text-lg tracking-widest text-[#8ed3e3] mb-6 font-outfit text-center">
                        {formTitle}
                    </h3>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {/* Inputs */}
                        <input
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            type="text"
                            placeholder="Your Name"
                            className="bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                        />
                        <input
                            required
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            type="text"
                            placeholder="Company"
                            className="bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                        />
                        <input
                            required
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            type="text"
                            placeholder="Phone"
                            className="bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                        />
                        <input
                            required
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            type="email"
                            placeholder="Email"
                            className="bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                        />

                        {/* Machine Type Select */}
                        <div className={`relative ${showControllerSelect ? "md:col-span-1" : "md:col-span-2"}`}>
                            <select
                                required
                                name="machineType"
                                value={formData.machineType}
                                onChange={handleChange}
                                className="w-full bg-transparent border border-cyan-300/40 rounded-full px-5 pr-12 py-3 text-sm text-white focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition appearance-none"
                            >
                                <option className="bg-[#071d33]" value="" disabled>{selectPlaceholder}</option>
                                {selectOptions.map((option, i) => (
                                    <option key={i} value={option} className="bg-[#071d33]">{option}</option>
                                ))}
                            </select>

                            {/* Yellow Dropdown Arrow */}
                            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-yellow-400 text-xs">
                                ▼
                            </span>
                        </div>

                        {/* Optional Controller Select */}
                        {showControllerSelect && (
                            <div className="relative md:col-span-1">
                                <select
                                    required
                                    name="controller"
                                    value={formData.controller}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border border-cyan-300/40 rounded-full px-5 pr-12 py-3 text-sm text-white focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition appearance-none"
                                >
                                    <option className="bg-[#071d33]" value="" disabled>Select Controller</option>
                                    <option className="bg-[#071d33]" value="Vignan SG101">Vignan SG101</option>
                                    <option className="bg-[#071d33]" value="Vignan SG200">Vignan SG200</option>
                                    <option className="bg-[#071d33]" value="Vignan Elite Series">Vignan Elite Series</option>
                                    <option className="bg-[#071d33]" value="Other">Other</option>
                                </select>

                                {/* Yellow Dropdown Arrow */}
                                <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-yellow-400 text-xs">
                                    ▼
                                </span>
                            </div>
                        )}

                        {/* Required Solution */}
                        <input
                            required
                            name="solution"
                            value={formData.solution}
                            onChange={handleChange}
                            type="text"
                            placeholder="Required Solution"
                            className="md:col-span-2 bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                        />

                        {/* Message */}
                        <textarea
                            required
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Your Message"
                            className="md:col-span-2 bg-transparent border border-cyan-300/40 rounded-xl px-5 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition resize-none"
                        />

                        {/* Button */}
                        <div className="md:col-span-2 mt-4 space-y-4">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`theme-btn w-full py-3 tracking-widest text-sm flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                {isSubmitting ? "Submitting..." : mainBtnText}
                                {mainBtnText === "Request a demo" && !isSubmitting && <span className="text-white">🚀</span>}
                            </button>

                            {secondaryBtnText && (
                                <button className="w-full py-3 border border-cyan-300/40 rounded-full text-xs font-bold tracking-widest text-white uppercase hover:bg-white/5 transition-all cursor-pointer">
                                    {secondaryBtnText}
                                </button>
                            )}
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
};

export default ProductAssistanceForm;
