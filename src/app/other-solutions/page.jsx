"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import CommonFeatureGrid from "@/app/components/CommonFeatureGrid";
import OtherSolutionsDetails from "@/app/components/OtherSolutionsDetails";
import IndustriesSection from "@/app/components/IndustriesSection";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import {
    FaBullseye,
    FaPuzzlePiece,
    FaShieldAlt,
    FaSlidersH,
    FaHeadset
} from "react-icons/fa";
import { HiCheckBadge } from "react-icons/hi2";

const specializedNeedsItems = [
    {
        icon: <HiCheckBadge size={36} />,
        title: "Tailored for Specialized Machinery",
        description: "Designed for continuous operation in harsh hydraulic and manufacturing environments."
    },
    {
        icon: <FaBullseye size={36} />,
        title: "Enhanced Process Accuracy",
        description: "Ensures consistent output even in highly sensitive operations."
    },
    {
        icon: <FaPuzzlePiece size={36} />,
        title: "Seamless System Integration",
        description: "Works alongside existing PLCs, sensors, drives, and machine controllers."
    },
    {
        icon: <FaShieldAlt size={36} />,
        title: "Industry-Proven Reliability",
        description: "Used across packaging units, CNC workshops, and precision-tool industries."
    },
    {
        icon: <FaSlidersH size={36} />,
        title: "Customizable Control Logic",
        description: "Choose from amplifier, relay, transistor, or triac driver models for your application."
    },
    {
        icon: <FaHeadset size={36} />,
        title: "Long-Term Technical Support",
        description: "Trusted by machine builders and OEMs across plastics, hydraulics, and automation sectors."
    }
];

export default function OtherSolutionsPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/other-solutions/bg.png"
                badge="CUSTOM AUTOMATION"
                title={<>Other Automation <span className="text-[#8ed3e3]">Solutions</span></>}
                description={[
                    "Tailored control systems for packaging, CNC machinery, diamond tool processing, and industrial software applications.",
                    "Vignan delivers specialized automation modules built to meet specific industry needs — providing better control, higher accuracy, and improved operational efficiency across a range of niche manufacturing processes."
                ]}
                primaryBtn={{
                    text: "REQUEST A CUSTOM SOLUTION",
                    link: "/Contact"
                }}
                secondaryBtn={{
                    text: "TALK TO AN ENGINEER",
                    link: "/Contact"
                }}
                showStats={false}
            />

            <CommonFeatureGrid
                badge="WHY THESE SOLUTIONS MATTER"
                title={<>Built for <span className="text-[#8ed3e3]">Specialized Needs</span></>}
                description="Engineered to deliver reliability, precision, and long-term performance in demanding industrial environments."
                items={specializedNeedsItems}
            />

            {/* Packaging & Labelling */}
            <OtherSolutionsDetails
                image="/images/other-solutions/packaging.png"
                imageRight={false}
                isDarker={false}
                badge="CUSTOM AUTOMATION"
                title={<>Packaging & Labelling <span className="text-[#8ed3e3]">Automation Solutions</span></>}
                description={[
                    "Vignan offers control systems designed to automate multiple stages of packaging and labelling operations.",
                    "From product handling to final labeling, each module ensures precision, timing accuracy, and smooth integration with existing machinery."
                ]}
                capabilities={[
                    "Filling and dispensing automation",
                    "Label placement and verification",
                    "Conveyor synchronization",
                    "Reject / quality check integration"
                ]}
                industries={["FMCG", "Food & Beverage", "Consumer Goods"]}
            />

            {/* Diamond Tool */}
            {/* <OtherSolutionsDetails
                image="/images/other-solutions/diamong.png"
                imageRight={true}
                isDarker={true}
                badge="DIAMOND TOOL SOLUTIONS"
                title={<>Diamond Tool <span className="text-[#8ed3e3]">Automation Solutions</span></>}
                description={[
                    "Vignan's solutions for diamond tool production support high-precision processes such as cold compact pressing and hot sintering.",
                    "These controllers ensure stable output, controlled temperature/pressure cycles, and improved tool quality."
                ]}
                capabilities={[
                    "Cold-Compact Press Controller",
                    "Hot Sintering Process Controller",
                    "Dual Axis RAM & Punch Controller"
                ]}
                industries={["Diamond Tooling", "Powder Metallurgy"]}
            /> */}

            {/* CNC Machinery */}
            <OtherSolutionsDetails
                image="/images/other-solutions/cnc.png"
                imageRight={true}
                isDarker={false}
                badge="CNC SOLUTIONS"
                title={<>CNC Machinery <span className="text-[#8ed3e3]">Automation Solutions</span></>}
                description={[
                    "Our CNC automation modules support hydraulic presses, NC-CNC machines, punching systems, and bending machines.",
                    "These solutions offer accurate cycle control and consistent performance based on machinery mechanics and production requirements."
                ]}
                capabilities={[
                    "Motion and cycle sequencing",
                    "Punching, bending, and forming logic",
                    "Pressure and timing control",
                    "Operator-safe automation features"
                ]}
                industries={["Metal Fabrication", "Tooling", "Manufacturing"]}
            />

            {/* Industrial Software */}
            <OtherSolutionsDetails
                image="/images/other-solutions/industrial.png"
                imageRight={false}
                isDarker={true}
                badge="SOFTWARE SOLUTIONS"
                title={<>Industrial <span className="text-[#8ed3e3]">Software Solutions</span></>}
                description={[
                    "Vignan develops custom HMI and SCADA solutions designed to enhance machine monitoring, simplify operations, and improve production visibility."
                ]}
                capabilities={[
                    "Custom HMI interfaces",
                    "Line monitoring dashboards",
                    "SCADA for process visualization",
                    "Alarm/event tracking",
                    "Production analytics"
                ]}
                industries={["Plastics", "Automation", "Packaging", "CNC"]}
            />
            <IndustriesSection />

            <ProductAssistanceForm
                badge="CONNECT WITH US"
                title={<>Need a custom automation <span className="text-[#8ed3e3]">solution for your machinery?</span></>}
                subtitle="Our engineers will help evaluate your process and design a solution that fits your operational needs."
            />
        </main>
    );
}
