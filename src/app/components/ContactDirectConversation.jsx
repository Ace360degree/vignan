import Link from 'next/link';

const ContactDirectConversation = () => {
    return (
        <section className="bg-[#021b3a] py-24 px-6 md:px-12 font-outfit relative overflow-hidden border-t border-[#1e293b]">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#8ed3e3]/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white leading-tight">
                    Prefer a <span className="text-[#8ed3e3]">Direct Conversation?</span>
                </h2>
                <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
                    If your requirement is urgent or you want to discuss a project immediately, our team is available to help.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="#locations"
                        className="theme-btn px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase"
                    >
                        REACH OUR LOCATION
                    </Link>
                    <Link
                        href="mailto:info@vignanelectronics.com"
                        className="px-10 py-4 rounded-full border border-white/20 text-xs font-bold tracking-[0.2em] uppercase text-white hover:bg-white/5 transition-all duration-300"
                    >
                        GET IN TOUCH
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ContactDirectConversation;
