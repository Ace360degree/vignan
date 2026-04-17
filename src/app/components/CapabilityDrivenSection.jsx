"use client";

import React from "react";

const capabilities = [
    {
        title: "Precision Control & Stability",
        description:
            "Ensure consistent machine performance with reliable and accurate control systems built for demanding industrial environments.",
        icon: "/images/application/why1.png", // Path will likely need to be adjusted to point to the exact right local icon
    },
    {
        title: "Application-Specific Logic",
        description:
            "Control systems tailored to match exact machine functions, ensuring optimal performance for each application.",
        icon: "/images/application/why2.png",
    },
    {
        title: "Scalable & Future-Ready",
        description:
            "Designed to support both legacy systems and modern automation upgrades without disruption.",
        icon: "/images/application/why3.png",
    },
    {
        title: "Seamless System Integration",
        description:
            "Easily integrates with existing machines, sensors, and factory systems for smooth operations.",
        icon: "/images/application/why4.png",
    },
];

export default function CapabilityDrivenSection() {
    return (
        <section className="capability-section">
            <div className="capability-container">
                <div className="capability-header">
                    <span className="capability-badge">WHY OUR APPLICATIONS DELIVER REAL PERFORMANCE</span>
                    <h2 className="capability-title">Application-focused + capability-driven</h2>
                </div>

                <div className="capability-grid">
                    {capabilities.map((item, i) => (
                        <div key={i} className="capability-card">
                            <div className="capability-icon-wrap">
                                <img src={item.icon} alt={item.title} className="capability-icon" />
                            </div>
                            <h3 className="capability-title-card">{item.title}</h3>
                            <p className="capability-desc">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .capability-section {
                    background: radial-gradient(ellipse at 50% 100%, rgba(10, 1, 24, 0.5) 0%, rgba(9, 36, 61, 1) 85%);
                    padding: 80px 24px;
                    width: 100%;
                }
                
                .capability-container {
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .capability-header {
                    text-align: center;
                    margin-bottom: 60px;
                }

                .capability-badge {
                    display: inline-block;
                    font-size: 14px;
                    font-weight: 700;
                    letter-spacing: 0.15em;
                    color: #D7B264;
                    text-transform: uppercase;
                    margin-bottom: 14px;
                }

                .capability-title {
                    font-size: 39px;
                    font-weight: 700;
                    color: #ffffff;
                    margin: 0;
                    line-height: 1.2;
                }

                .capability-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 24px;
                }

                @media (max-width: 1024px) {
                    .capability-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (max-width: 640px) {
                    .capability-grid {
                        grid-template-columns: 1fr;
                    }
                    .capability-section {
                        padding: 60px 16px;
                    }
                }

                .capability-card {
                    background: transparent;
                    border: 1px solid rgba(142, 211, 227, 0.28);
                    border-radius: 12px;
                    padding: 32px 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    transition: all 0.3s ease;
                }
                .capability-card:hover {
                    border-color: #8ed3e3;
                    box-shadow: 0 0 30px rgba(34, 211, 238, 0.1);
                }

                .capability-icon-wrap {
                    width: 56px;
                    height: 56px;
                    border-radius: 10px;
                    background: rgba(9, 36, 61, 0.88); /* Faint background for icon box */
                    border: 1px solid rgba(29, 105, 173, 1); /* Thin cyan-ish border */
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 8px;
                }

                .capability-icon {
                    width: 38px;
                    height: 38px;
                    object-fit: contain;
                    /* No filter here, assuming you will drop in your cyan-colored icons from local folders */
                }

                .capability-title-card {
                    font-size: 20px;
                    font-weight: 900;
                    color: #ffffff; /* Or '#8ed3e3' if you prefer cyan title */
                    margin: 0;
                    line-height: 1.3;
                }

                .capability-desc {
                    font-size: 16px;
                    color: rgba(255, 255, 255, 0.6);
                    line-height: 1.2;
                    margin: 0;
                }
            `}</style>
        </section>
    );
}
