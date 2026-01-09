"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import CommonFeatureGrid from "@/app/components/CommonFeatureGrid";
import DriverCardsRange from "@/app/components/DriverCardsRange";
import DriverCardsApplicationsTable from "@/app/components/DriverCardsApplicationsTable";
import DriverCardsCommonApplications from "@/app/components/DriverCardsCommonApplications";
import DriverCardsDownloads from "@/app/components/DriverCardsDownloads";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import IndustriesSection from "@/app/components/IndustriesSection";
import {
    FaShieldAlt,
    FaPuzzlePiece,
    FaCube,
    FaBullseye,
    FaLayerGroup,
    FaSync
} from "react-icons/fa";

const whyDriverCardsItems = [
    {
        icon: <FaShieldAlt size={36} />,
        title: "Industrial Reliability",
        description: "Designed for continuous operation in harsh hydraulic and manufacturing environments."
    },
    {
        icon: <FaPuzzlePiece size={36} />,
        title: "Wide Valve Compatibility",
        description: "Supports proportional, PWM, linear, on/off, and high-frequency valve types."
    },
    {
        icon: <FaCube size={36} />,
        title: "Modular 3U / 4U Format",
        description: "Easy to integrate into existing control cabinets and retrofit systems."
    },
    {
        icon: <FaBullseye size={36} />,
        title: "High-Precision Control",
        description: "Ensures accurate response and stable performance for all electrohydraulic drivers."
    },
    {
        icon: <FaLayerGroup size={36} />,
        title: "Multiple Driver Options",
        description: "Choose from amplifier, relay, transistor, or triac driver models for your application."
    },
    {
        icon: <FaSync size={36} />,
        title: "Proven in Automation",
        description: "Trusted by machine builders and OEMs across plastics, hydraulics, and automation sectors."
    }
];

export default function ElectronicDriverCardsPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/edriver-cards/bg.png"
                badge={<div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-400" />INDUSTRIAL-GRADE PRECISION</div>}
                title={<>Electronic <span className="text-cyan-300">Driver Cards</span></>}
                description={[
                    "Industrial-grade electrohydraulic drivers engineered for precision, reliability, and seamless machine integration.",
                    "Vignan's range of analog and digital driver cards are built for demanding industrial environments, supporting proportional valves, relays, transistors, and triac-based control systems. Available in 3U and 4U modular formats, they provide stable signal processing for open-loop and closed-loop control applications."
                ]}
                primaryBtn={{
                    text: "DOWNLOAD OVERVIEW PDF",
                    link: "#"
                }}
                showStats={false}
            />

            <CommonFeatureGrid
                badge="WHY CHOOSE US"
                title="Why Vignan Driver Cards?"
                description="Industry-leading electronic driver solutions trusted by manufacturers worldwide."
                items={whyDriverCardsItems}
            />

            <DriverCardsRange />

            <DriverCardsApplicationsTable />

            <DriverCardsCommonApplications />

            <IndustriesSection />

            <DriverCardsDownloads />

            <ProductAssistanceForm
                badge="ENGINEER SUPPORT"
                title={<>Need help selecting the right <span className="text-cyan-300">driver card?</span></>}
                subtitle="Our technical engineers can guide you based on your valve type, control requirement, and panel configuration."
            />
        </main>
    );
}
