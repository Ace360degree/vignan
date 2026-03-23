"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import CommonFeatureGrid from "@/app/components/CommonFeatureGrid";
import IndustriesSection from "@/app/components/IndustriesSection";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import OtherSolutionsDetails from "@/app/components/OtherSolutionsDetails";
import {
    FaMicrochip,
    FaCogs,
    FaShieldAlt,
    FaChartLine,
    FaClock,
    FaTools
} from "react-icons/fa";
import { HiCheckBadge } from "react-icons/hi2";

const blowMoldingFeatures = [
    {
        icon: <HiCheckBadge size={36} />,
        title: "Precise Parison Control",
        description: "Highly accurate parison programming for consistent wall thickness and reduced material waste."
    },
    {
        icon: <FaCogs size={36} />,
        title: "Multi-Station Sync",
        description: "Seamless synchronization for single and double-station blow molding machines."
    },
    {
        icon: <FaShieldAlt size={36} />,
        title: "Rugged Industrial Design",
        description: "Built to withstand high-cycle production and harsh factory environments 24/7."
    },
    {
        icon: <FaMicrochip size={36} />,
        title: "Advanced PLC Integration",
        description: "Direct interface with extrusion systems and automated take-out equipment."
    },
    {
        icon: <FaClock size={36} />,
        title: "Reduced Cycle Times",
        description: "Optimized valve timing and rapid response controls to maximize production throughput."
    },
    {
        icon: <FaTools size={36} />,
        title: "Easy Maintenance",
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
                    "Advanced control systems designed for high-performance single and multi-station blow molding machines.",
                    "Vignan delivers specialized automation modules that ensure precise wall thickness, cooling timing, and station synchronization — helping you achieve superior part quality."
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

            {/* Section 1 */}
            <OtherSolutionsDetails
                image="/images/industries/industries-1.png"
                imageRight={false}
                isDarker={false}
                badge="SINGLE STATION"
                title={<>High-Stability <span className="text-[#8ed3e3]">Single Station</span></>}
                description={[
                    "Optimized for precision containers and specialized parts, our controllers provide absolute control over the blow sequence.",
                    "Integrates with all major extrusion systems for a unified operator interface."
                ]}
                capabilities={[
                    "100-point parison programming",
                    "Mold safety and protection",
                    "Integrated heater zone management",
                    "Automated takeout sync"
                ]}
                industries={["Personal Care", "Pharmaceutical", "Consumer Goods"]}
            />

            {/* Section 2 */}
            <OtherSolutionsDetails
                image="/images/industries/industries-2.png"
                imageRight={true}
                isDarker={true}
                badge="DOUBLE STATION"
                title={<>High-Volume <span className="text-[#8ed3e3]">Double Station</span></>}
                description={[
                    "Designed for high-output production environments, supporting synchronized dual-station operations.",
                    "Touch-screen HMIs make it easy for operators to monitor and adjust both stations from a single point."
                ]}
                capabilities={[
                    "Station sync and load balancing",
                    "Rapid cycle optimization",
                    "Real-time diagnostic alerts",
                    "Recipe management system"
                ]}
                industries={["Automotive", "Industrial Containers", "FMCG"]}
            />

            <IndustriesSection />

            <ProductAssistanceForm
                badge="CONNECT WITH US"
                title={<>Need specialized <span className="text-[#8ed3e3]">blow molding automation?</span></>}
                subtitle="Our engineers will help you design a control system that optimizes your production for quality and efficiency."
            />
        </main>
    );
}
