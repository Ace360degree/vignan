"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import CommonFeatureGrid from "@/app/components/CommonFeatureGrid";
import BlowMoldingSection from "@/app/components/BlowMoldingSection";
import BlowMoldingSmartControlSection from "@/app/components/BlowMoldingSmartControlSection";
import BlowMoldingComparison from "@/app/components/BlowMoldingComparison";
import IndustriesSection from "@/app/components/IndustriesSection";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import OtherSolutionsDetails from "@/app/components/OtherSolutionsDetails";
import {
    FaMicrochip,
    FaCogs,
    FaShieldAlt,
    FaChartLine,
    FaEye,
    FaUserCircle
} from "react-icons/fa";


const blowMoldingFeatures = [
    {
        icon: <FaChartLine size={36} />,
        title: "Stable Parison Control",
        description: "Highly accurate parison programming for consistent wall thickness and reduced material waste."
    },
    {
        icon: <FaCogs size={36} />,
        title: "Blow Moulding Optimized",
        description: "Seamless synchronization for single and double-station blow molding machines."
    },
    {
        icon: <FaEye size={36} />,
        title: "Real-Time Monitoring",
        description: "Built to withstand high-cycle production and harsh factory environments 24/7."
    },
    {
        icon: <FaMicrochip size={36} />,
        title: "Compact & Efficient Systems",
        description: "Direct interface with extrusion systems and automated take-out equipment."
    },
    {
        icon: <FaUserCircle size={36} />,
        title: "Operator-Friendly Interface",
        description: "Optimized valve timing and rapid response controls to maximize production throughput."
    },
    {
        icon: <FaShieldAlt size={36} />,
        title: "Reliable Industrial Performance",
        description: "Modular components and detailed diagnostic displays for minimal downtime."
    }
];

export default function BlowMoldingPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/other-solutions/bg.png"
                badge="BLOW MOLDING"
                title={<>Blow Molding <span className="text-[#8ed3e3]">Solutions</span></>}
                description={[
                    "Precision-driven, reliable, and energy-efficient control systems for modern blow moulding machines.",
                    "Vignan delivers advanced HMIs and controllers designed for extrusion, injection, and stretch blow moulding machines—ensuring consistent output, process stability, and optimal performance across a wide range of applications."
                ]}
                primaryBtn={{
                    text: "REQUEST A QUOTE",
                    link: "#"
                }}
                secondaryBtn={{
                    text: "TALK TO AN ENGINEER",
                    link: "#"
                }}
                showStats={false}
            />

            <CommonFeatureGrid
                badge="CORE CAPABILITIES"
                title={<>Excellence in <span className="text-[#8ed3e3]">Blow Molding</span></>}
                description="Our automation solutions are engineered to handle the unique challenges of modern blow molding technology."
                items={blowMoldingFeatures}
            />

            <BlowMoldingSection />
            <BlowMoldingSmartControlSection />
            <BlowMoldingComparison />
            <IndustriesSection />

            <ProductAssistanceForm
                badge="CONNECT WITH US"
                title={<>Need specialized <span className="text-[#8ed3e3]">blow molding automation?</span></>}
                subtitle="Our engineers will help you design a control system that optimizes your production for quality and efficiency."
            />
        </main>
    );
}
