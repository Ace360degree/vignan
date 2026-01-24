"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const DownloadAccordian = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="mb-6 border border-white/10 rounded-2xl overflow-hidden bg-[#030d16]/50 backdrop-blur-xl shadow-2xl">
            {/* Header */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-white/5 transition-colors group"
            >
                <h3 className="text-xl md:text-2xl font-bold text-white font-outfit tracking-wide group-hover:text-[#8ed3e3] transition-colors">
                    {title}
                </h3>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="text-white/40 group-hover:text-white transition-colors"
                >
                    <FaChevronDown size={20} />
                </motion.div>
            </button>

            {/* Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 md:p-8 pt-0 space-y-2">
                            {/* Sub-header or description if needed */}
                            <p className="text-white/40 text-xs font-bold tracking-[0.2em] mb-6 uppercase">
                                {title} - Controller Series
                            </p>
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DownloadAccordian;
