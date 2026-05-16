"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";
import { sendEnquiry } from "@/lib/api";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    company: "",
    message: "",
    privacy: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Merge first and last name for backend 'name' field
      const submissionData = {
        ...formData,
        name: `${formData.firstName} ${formData.lastName}`
      };

      await sendEnquiry(submissionData);

      Swal.fire({
        title: "Thank You!",
        text: "Your message has been received. We will get back to you shortly.",
        icon: "success",
        background: "#02101c",
        color: "#fff",
        confirmButtonColor: "#8ed3e3"
      }).then(() => {
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          company: "",
          message: "",
          privacy: false
        });
        e.target.reset();
      });
    } catch (error) {
      console.error("Submission error:", error);
      Swal.fire({
        title: "Error!",
        text: "Something went wrong. Please try again later.",
        icon: "error",
        background: "#02101c",
        color: "#fff",
        confirmButtonColor: "#8ed3e3"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section
      id="contact-form"
      className="relative w-full bg-[#02101c] py-24 px-6 md:px-12 lg:px-20 text-white overflow-hidden font-outfit"
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(142, 211, 227, 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(142, 211, 227, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
            ENQUIRY
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Enquire <span className="text-[#8ed3e3]">Now</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            Have a requirement? Share your details, and our team will get back to you promptly.
          </p>
        </div>

        {/* === Form === */}
        <div className="bg-[#0a1a2a]/40 backdrop-blur-md border border-[#1e293b] rounded-[2.5rem] p-8 md:p-12 shadow-[0_0_50px_rgba(0,180,255,0.03)]">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* First & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-1">First Name</label>
                <input
                  required
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full p-4 rounded-2xl bg-[#02101c]/60 border border-[#1e293b] text-white placeholder-gray-600 focus:outline-none focus:border-[#8ed3e3]/50 focus:ring-1 focus:ring-[#8ed3e3]/20 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-1">Last Name</label>
                <input
                  required
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full p-4 rounded-2xl bg-[#02101c]/60 border border-[#1e293b] text-white placeholder-gray-600 focus:outline-none focus:border-[#8ed3e3]/50 focus:ring-1 focus:ring-[#8ed3e3]/20 transition-all"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-1">Phone Number</label>
                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. +91 9876543210"
                  className="w-full p-4 rounded-2xl bg-[#02101c]/60 border border-[#1e293b] text-white placeholder-gray-600 focus:outline-none focus:border-[#8ed3e3]/50 focus:ring-1 focus:ring-[#8ed3e3]/20 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-1">Email Address</label>
                <input
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="e.g. name@company.com"
                  className="w-full p-4 rounded-2xl bg-[#02101c]/60 border border-[#1e293b] text-white placeholder-gray-600 focus:outline-none focus:border-[#8ed3e3]/50 focus:ring-1 focus:ring-[#8ed3e3]/20 transition-all"
                />
              </div>
            </div>

            {/* Company Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-1">Company Name</label>
              <input
                required
                name="company"
                value={formData.company}
                onChange={handleChange}
                type="text"
                placeholder="Where do you work?"
                className="w-full p-4 rounded-2xl bg-[#02101c]/60 border border-[#1e293b] text-white placeholder-gray-600 focus:outline-none focus:border-[#8ed3e3]/50 focus:ring-1 focus:ring-[#8ed3e3]/20 transition-all"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-1">Your Message</label>
              <textarea
                required
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="How can we help you?"
                className="w-full p-4 rounded-2xl bg-[#02101c]/60 border border-[#1e293b] text-white placeholder-gray-600 focus:outline-none focus:border-[#8ed3e3]/50 focus:ring-1 focus:ring-[#8ed3e3]/20 transition-all resize-none"
              ></textarea>
            </div>

            {/* Checkbox */}
            <div className="flex items-center justify-start gap-4 text-sm text-gray-400 p-2">
              <div className="relative flex items-center">
                <input
                  required
                  name="privacy"
                  checked={formData.privacy}
                  onChange={handleChange}
                  type="checkbox"
                  id="privacy"
                  className="w-5 h-5 rounded border-[#1e293b] bg-[#02101c] text-[#8ed3e3] focus:ring-[#8ed3e3]/20 focus:ring-offset-0 transition-all cursor-pointer"
                />
              </div>
              <label htmlFor="privacy" className="cursor-pointer selecting-none">
                I have read and I agree to the terms of the{" "}
                <a href="#" className="text-[#8ed3e3] underline hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`theme-btn w-full md:w-auto px-12 py-4 tracking-[0.2em] text-xs font-bold uppercase transition-all ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? "SENDING..." : "GET IN TOUCH!"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
