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

const rubberMoldingFeatures = [
    {
        icon: <HiCheckBadge size={36} />,
        title: "Precise Temperature Control",
        description: "Multi-zone PID control ensuring uniform heating and preventing rubber scorch."
    },
    {
        icon: <FaCogs size={36} />,
        title: "Optimized Cure Cycles",
        description: "Programmable timers and pressure profiles for consistent part quality and reduced waste."
    },
    {
        icon: <FaShieldAlt size={36} />,
        title: "Rugged Industrial Design",
        description: "Built to withstand high temperatures and harsh factory environments 24/7."
    },
    {
        icon: <FaMicrochip size={36} />,
        title: "Advanced PLC Integration",
        description: "Seamlessly connects with complex hydraulic systems and auxiliary equipment."
    },
    {
        icon: <FaClock size={36} />,
        title: "Reduced Cycle Times",
        description: "Smart sequencing and rapid response controls to maximize production throughput."
    },
    {
        icon: <FaTools size={36} />,
        title: "Easy Maintenance",
        description: "Modular components and detailed diagnostic displays for minimal downtime."
    }
];

export default function RubberMoldingPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/other-solutions/bg.png"
                badge="RUBBER MOLDING"
                title={<>Rubber Molding <span className="text-[#8ed3e3]">Solutions</span></>}
                description={[
                    "High-precision control systems designed for both horizontal and vertical rubber molding machines.",
                    "Vignan delivers specialized automation modules that ensure precise pressure, temperature, and timing control — helping you achieve superior part quality and operational efficiency."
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
                title={<>Excellence in <span className="text-[#8ed3e3]">Rubber Processing</span></>}
                description="Our automation solutions are engineered to handle the unique challenges of rubber vulcanization and molding."
                items={rubberMoldingFeatures}
            />

            {/* Horizontal Molding Section */}
            <OtherSolutionsDetails
                image="/images/industries/industries-1.png"
                imageRight={false}
                isDarker={false}
                badge="HORIZONTAL MOLDING"
                title={<>High-Speed <span className="text-[#8ed3e3]">Horizontal Solutions</span></>}
                description={[
                    "Designed for high-volume production, our horizontal rubber molding controllers provide rapid cycle times and precise material injection.",
                    "The system handles complex mold sequences and ensures consistent clamp pressure throughout the curing process."
                ]}
                capabilities={[
                    "High-speed injection control",
                    "Mold safety and protection",
                    "Integrated heater zone management",
                    "Multi-stage clamping profiles"
                ]}
                industries={["Automotive", "Industrial Seals", "Consumer Goods"]}
            />

            {/* Vertical Molding Section */}
            <OtherSolutionsDetails
                image="/images/industries/industries-2.png"
                imageRight={true}
                isDarker={true}
                badge="VERTICAL MOLDING"
                title={<>Precision <span className="text-[#8ed3e3]">Vertical Solutions</span></>}
                description={[
                    "Our vertical molding automation is ideal for insert molding and specialized rubber components requiring careful manual or automated placement.",
                    "Compact HMI designs and intuitive controls make it easy for operators to manage complex molding tasks efficiently."
                ]}
                capabilities={[
                    "Shuttle and rotary table support",
                    "Insert placement synchronization",
                    "Precision pressure holding",
                    "Compact foot-print HMI"
                ]}
                industries={["Electronics", "Medical Devices", "Aerospace"]}
            />

            <IndustriesSection />

            <ProductAssistanceForm
                badge="CONNECT WITH US"
                title={<>Need specialized <span className="text-[#8ed3e3]">rubber molding automation?</span></>}
                subtitle="Our engineers will help you design a control system that optimizes your molding process for quality and speed."
            />
        </main>
    );
}
