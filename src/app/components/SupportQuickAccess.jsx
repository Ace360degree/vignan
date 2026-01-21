import Link from 'next/link';
import { FaBook, FaDownload, FaVideo, FaExclamationTriangle, FaCloudDownloadAlt, FaMapMarkerAlt } from 'react-icons/fa';

const SupportQuickAccess = () => {
    const items = [
        {
            title: "Documentation",
            description: "Manuals, wiring diagrams, CAD drawings, and technical references grouped by product model and system.",
            linkText: "View Documentation",
            link: "/support/documentation",
            icon: <FaBook className="w-6 h-6" />
        },
        {
            title: "Download Center",
            description: "Central library of all downloadable resources — manuals, wiring diagrams, firmware updates, driver card documents.",
            linkText: "Open Download Center",
            link: "/support/downloads",
            icon: <FaDownload className="w-6 h-6" />
        },
        {
            title: "Video Tutorials",
            description: "Step-by-step video guides for wiring, installation, parameter setup, driver card usage, and firmware updates.",
            linkText: "Explore Tutorials",
            link: "/Support/tutorials",
            icon: <FaVideo className="w-6 h-6" />
        },
        {
            title: "Troubleshooting Guides",
            description: "Find solutions to common issues, error codes, and wiring/parameter-related problems — quickly.",
            linkText: "Open Troubleshooting",
            link: "/support/troubleshooting",
            icon: <FaExclamationTriangle className="w-6 h-6" />
        },
        {
            title: "Firmware Updates",
            description: "Access the latest firmware versions and update instructions for each controller model.",
            linkText: "View Firmware Files",
            link: "/support/firmware",
            icon: <FaCloudDownloadAlt className="w-6 h-6" />
        },
        {
            title: "Service Centers",
            description: "Locate an authorized Vignan service center for repairs, component replacement, and on-site assistance.",
            linkText: "Find A Service Center",
            link: "/Support/service-centers",
            icon: <FaMapMarkerAlt className="w-6 h-6" />
        }
    ];

    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8ed3e3]/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                    QUICK ACCESS
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                    Find What <span className="text-[#8ed3e3]">You Need</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed mb-16 px-4">
                    Access all support resources organized for oems, machine builders, service engineers & operators.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0a1a2a]/40 backdrop-blur-md border border-[#1e293b] rounded-[2rem] p-10 text-left group hover:border-[#8ed3e3]/30 transition-all duration-300 flex flex-col items-start"
                        >
                            <div className="w-14 h-14 bg-[#1e293b] rounded-2xl flex items-center justify-center mb-8 border border-[#1e293b] text-[#8ed3e3] group-hover:bg-[#8ed3e3]/10 group-hover:border-[#8ed3e3]/20 transition-all duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#8ed3e3] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm font-medium leading-relaxed mb-8 flex-grow">
                                {item.description}
                            </p>
                            <Link
                                href={item.link}
                                className="text-[#8ed3e3] text-xs font-bold flex items-center gap-2 group/link hover:text-white transition-colors"
                            >
                                {item.linkText}
                                <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SupportQuickAccess;
