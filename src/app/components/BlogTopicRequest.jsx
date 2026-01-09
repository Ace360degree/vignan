import React from 'react';

const BlogTopicRequest = () => {
    return (
        <div className="mt-16 p-8 border border-slate-700/50 rounded-2xl bg-[#0a1926] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                {/* Left Side: Content */}
                <div>
                    <span className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase mb-4 block">
                        Connect With Us
                    </span>
                    <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 leading-tight">
                        Have a Topic You <span className="text-[#8ed3e3]">Want Us to Cover?</span>
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-6">
                        Our experts publish content shaped by real user questions. If you'd like insights on automation, controller selection, or machine optimization, let us know.
                    </p>
                </div>

                {/* Right Side: Form */}
                <div className="bg-[#02101c]/50 p-6 rounded-xl border border-slate-700/50">
                    <h3 className="text-white text-lg font-bold mb-2 uppercase">Subscribe to Our Newsletter</h3>
                    <p className="text-slate-500 text-xs mb-6">
                        Stay tuned about upcoming events, industry news, product launches and more!
                    </p>

                    <form className="space-y-4">
                        <div>
                            <input
                                type="email"
                                placeholder="Enter your business email id"
                                className="w-full bg-transparent border border-slate-600 rounded-lg px-4 py-3 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#8ed3e3] transition-colors"
                            />
                        </div>
                        <div className="relative">
                            <select
                                className="w-full bg-transparent border border-slate-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#8ed3e3] transition-colors appearance-none cursor-pointer"
                                defaultValue=""
                            >
                                <option value="" disabled className="bg-[#02101c]">Select Country</option>
                                <option value="India" className="bg-[#02101c]">India</option>
                                <option value="USA" className="bg-[#02101c]">USA</option>
                                <option value="Other" className="bg-[#02101c]">Other</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </div>
                        </div>

                        <div className="flex items-start gap-2 mt-2">
                            <input
                                type="checkbox"
                                id="privacy"
                                className="mt-1 w-4 h-4 rounded border-slate-600 bg-transparent text-[#8ed3e3] focus:ring-0 focus:ring-offset-0"
                            />
                            <label htmlFor="privacy" className="text-[10px] text-slate-500 leading-tight cursor-pointer select-none">
                                I have read and agree to this site's Privacy Policy
                            </label>
                        </div>

                        <button type="submit" className="w-full mt-2 theme-btn">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BlogTopicRequest;
