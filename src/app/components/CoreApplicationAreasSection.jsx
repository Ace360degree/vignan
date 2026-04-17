"use client";

import React from "react";
import Image from "next/image";

const cards = [
    {
        title: "Machine Process Control",
        description:
            "Precise control of temperature, pressure, and cycle timing to ensure consistent production quality.",
        image: "/images/application/corecard.jpeg",
        icon: "/images/application/core1.png",
        tags: ["Temperature Control Systems", "Pressure Monitoring", "Cycle Optimization"],
    },
    {
        title: "Machine Automation",
        description:
            "Automating machine functions to reduce manual dependency and improve speed.",
        image: "/images/application/corecard2.jpeg",
        icon: "/images/application/core2.png",
        tags: ["Injection & Blow Moulding Automation", "Sequential Control Logic", "Robotics Integration"],
    },
    {
        title: "Monitoring & Diagnostics",
        description:
            "Real-time visibility into machine performance and production output.",
        image: "/images/application/corecard3.jpeg",
        icon: "/images/application/core3.png",
        tags: ["Production Monitoring", "Alarm Systems", "Fault Detection"],
    },
    {
        title: "System Integration",
        description:
            "Seamless integration with existing machines and factory systems.",
        image: "/images/application/corecard4.jpeg",
        icon: "/images/application/core4.png",
        tags: ["PLC / HMI Integration", "Sensor & Actuator Integration", "Legacy Machine Upgrades"],
    },
    {
        title: "Custom Control Solutions",
        description:
            "Tailored automation logic built specifically for your machine requirements.",
        image: "/images/application/corecard5.jpeg",
        icon: "/images/application/core5.png",
        tags: ["Custom-PLC Programming", "Machine-Specific Tuning", "OEM-Level Customization"],
    },
    {
        title: "Remote Monitor & IoT Connect",
        description:
            "Enable real-time remote access, data tracking, and machine connectivity for smarter and more efficient operations.",
        image: "/images/application/corecard6.jpeg",
        icon: "/images/application/core6.png",
        tags: ["Remote Machine Monitoring", "Cloud Data Access", "IoT Integration", "Mobile Dashboard"],
    },
];

export default function CoreApplicationAreasSection() {
    return (
        <section className="core-app-section">
            {/* Header */}
            <div className="core-app-header">
                <span className="core-app-badge">ENABLING PERFORMANCE ACROSS MACHINE APPLICATIONS</span>
                <h2 className="core-app-title">
                    <span className="core-app-title-plain">CORE </span>
                    <span className="core-app-title-highlight">APPLICATION </span>
                    <span className="core-app-title-plain">AREAS</span>
                </h2>
                <p className="core-app-subtitle">
                    Engineered to enhance machine performance, our control systems power precision, automation, and
                    real-time monitoring across industrial applications.
                </p>
            </div>

            {/* Cards Grid */}
            <div className="core-app-grid">
                {cards.map((card, i) => (
                    <div key={i} className="core-app-card">
                        {/* Background Image */}
                        <div className="core-card-img-wrap">
                            <Image
                                src={card.image}
                                alt={card.title}
                                fill
                                className="core-card-img"
                                unoptimized
                            />
                            {/* Dark overlay */}
                            <div className="core-card-overlay" />
                        </div>

                        {/* Content */}
                        <div className="core-card-content">
                            {/* Icon */}
                            <div className="core-card-icon-wrap">
                                <img
                                    src={card.icon}
                                    alt={`${card.title} icon`}
                                    className="core-card-icon"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="core-card-title">{card.title}</h3>

                            {/* Description */}
                            <p className="core-card-desc">{card.description}</p>

                            {/* Tags */}
                            <div className="core-card-tags-row">
                                <span className="core-card-ideal">Ideal for :</span>
                                <div className="core-card-tags">
                                    {card.tags.map((tag, j) => (
                                        <span key={j} className="core-card-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
                .core-app-section {
                    background: #02101c;
                    padding: 80px 24px;
                    width: 100%;
                }

                /* ── Header ── */
                .core-app-header {
                    text-align: center;
                    max-width: 880px;
                    margin: 0 auto 56px;
                }

                .core-app-badge {
                    display: inline-block;
                    font-size: 14px;
                    font-weight: 600;
                    letter-spacing: 0.1em;
                    color: #D7B264;
                    text-transform: uppercase;
                    margin-bottom: 14px;
                }

                .core-app-title {
                    font-size: 39px;
                    font-weight: 700;
                    letter-spacing: 0.04em;
                    margin: 0 0 16px;
                    line-height: 1.1;
                }

                .core-app-title-plain {
                    color: #ffffff;
                }

                .core-app-title-highlight {
                    color: #8ed3e3;
                }

                .core-app-subtitle {
                    color: #ffffff;
                    font-size: 20px;
                    line-height: 1.7;
                    margin: 0;
                }

                /* ── Grid ── */
                .core-app-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                @media (max-width: 1024px) {
                    .core-app-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (max-width: 640px) {
                    .core-app-grid {
                        grid-template-columns: 1fr;
                    }
                    .core-app-section {
                        padding: 60px 16px;
                    }
                }

                /* ── Card ── */
                .core-app-card {
                    position: relative;
                    border-radius: 14px;
                    overflow: hidden;
                    border: 3px solid #8ED3E3;
                    background: #061929;
                    min-height: 300px;
                    display: flex;
                    flex-direction: column;
                    transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease;
                    cursor: default;
                }

                .core-app-card:hover {
                    border-color: rgba(142, 211, 227, 0.75);
                    box-shadow:
                        0 0 18px rgba(142, 211, 227, 0.22),
                        0 0 40px rgba(142, 211, 227, 0.10),
                        inset 0 0 20px rgba(142, 211, 227, 0.06);
                    transform: translateY(-3px);
                }

                /* Background image */
                .core-card-img-wrap {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                }

                .core-card-img {
                    object-fit: cover;
                    transition: transform 0.5s ease, opacity 0.35s ease;
                    opacity: 0.45;
                }

                .core-app-card:hover .core-card-img {
                    transform: scale(1.04);
                    opacity: 0.6;
                }

                .core-card-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        160deg,
                        rgba(2, 16, 28, 0.55) 0%,
                        rgba(2, 16, 28, 0.80) 60%,
                        rgba(2, 16, 28, 0.95) 100%
                    );
                    transition: background 0.35s ease;
                }

                .core-app-card:hover .core-card-overlay {
                    background: linear-gradient(
                        160deg,
                        rgba(2, 16, 28, 0.40) 0%,
                        rgba(2, 16, 28, 0.70) 60%,
                        rgba(2, 16, 28, 0.92) 100%
                    );
                }

                /* Content */
                .core-card-content {
                    position: relative;
                    z-index: 1;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    flex: 1;
                }

                /* Icon */
                .core-card-icon-wrap {
                    width: 55px;
                    height: 52px;
                    border-radius: 17px;
                    background: #8ED3E3;
                    border: 1px solid #1D69AD;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    transition: background 0.3s ease, border-color 0.3s ease;
                }

                .core-app-card:hover {
                    background: rgba(142, 211, 227, 0.20);
                    border-color: rgba(142, 211, 227, 0.55);
                }

                .core-card-icon {
                    width: 36px;
                    height: 36px;
                    object-fit: contain;   
                }

                /* Title */
                .core-card-title {
                    font-size: 20px;
                    font-weight: 700;
                    color: #8ED3E3;
                    margin: 0;
                    line-height: 1.3;
                }

                /* Description */
                .core-card-desc {
                    font-size: 13.5px;
                    color: rgba(255, 255, 255, 0.70);
                    line-height: 1.65;
                    margin: 0;
                }

                /* Tags row */
                .core-card-tags-row {
                    margin-top: auto;
                    padding-top: 8px;
                }

                .core-card-ideal {
                    font-size: 12px;
                    font-weight: 600;
                    color: #8ed3e3;
                    display: block;
                    margin-bottom: 8px;
                }

                .core-card-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                }

                .core-card-tag {
                    font-size: 11px;
                    font-weight: 500;
                    color: rgba(255, 255, 255, 0.80);
                    background: #0F3557;
                    border: 1px solid rgba(29, 105, 173, 0.55);
                    border-radius: 20px;
                    padding: 3px 10px;
                    white-space: nowrap;
                    transition: background 0.2s, border-color 0.2s, color 0.2s;
                }

                .core-app-card:hover {
                    background: rgba(142, 211, 227, 0.15);
                    border-color: rgba(142, 211, 227, 0.50);
                    color: #ffffff;
                }
            `}</style>
        </section>
    );
}
