"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import IndustrialApplicationsGrid from "@/app/components/IndustrialApplicationsGrid";
import WhyChooseVignanGrid from "@/app/components/WhyChooseVignanGrid";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import MatchedSolutionsTable from "@/app/components/MatchedSolutionsTable";
import IndustriesSection from "@/app/components/IndustriesSection";
import CoreApplicationAreasSection from "@/app/components/CoreApplicationAreasSection";
import CapabilityDrivenSection from "@/app/components/CapabilityDrivenSection";
import {
    LuSettings2,
    LuWind,
    LuArrowDownToDot,
    LuPackage,
    LuGem,
    LuMonitorPlay,
    LuShieldCheck,
    LuPenTool,
    LuZap,
    LuWifi
} from "react-icons/lu";

const applicationItems = [
    {
        title: "Injection Molding Machines",
        image: "/images/injection-molding.png",
        icon: <LuSettings2 size={28} />,
        description: "Precise, stable and operator-friendly HMIs for toggle & direct-locking IMM machines up to 2000T.",
        tags: ["Plastics", "Automotive", "Packaging components"]
    },
    {
        title: "Blow Moulding Machines",
        image: "/images/blow-molding.png",
        icon: <LuWind size={28} />,
        description: "Automation controllers for single/double-station blow molding machines, ensuring uniform parison control and cycle accuracy.",
        tags: ["Bottles", "Containers", "Industrial packaging"]
    },
    {
        title: "Rubber Molding Machines",
        image: "/images/injection-molding.png",
        icon: <LuSettings2 size={28} />,
        description: "Robust control systems tailored for rubber component manufacturing, delivering precise temperature and pressure management.",
        tags: ["Rubber seals", "Automotive components", "Industrial rubber"]
    },
    {
        title: "Custom Electronics",
        image: "/images/application/bg.png", // Using hero bg as placeholder
        icon: <LuArrowDownToDot size={28} />,
        description: "Tailored electronic solutions and embedded systems designed for specialized industrial and commercial requirements.",
        tags: ["Embedded systems", "Circuit boards", "IoT devices"]
    },
    {
        title: "Packaging & Labeling Automation",
        image: "/images/other-solutions/packaging.png",
        icon: <LuPackage size={28} />,
        description: "Control modules engineered for filling, sealing, labeling, and packaging-line motion.",
        tags: ["FMCG", "Pharma", "Food processing"]
    },

    {
        title: "Industrial Software & Monitoring",
        image: "/images/other-solutions/industrial.png",
        icon: <LuMonitorPlay size={28} />,
        description: "Custom HMI screens, SCADA integrations, and specialized sequencing logic for machinery OEMs.",
        tags: ["OEMs building custom automation workflows"]
    }
];

const whyChooseItems = [
    {
        icon: <LuShieldCheck size={24} />,
        title: "Proven Stability & Reliability",
        description: "Decades of field-tested performance across thousands of deployed controllers."
    },
    {
        icon: <LuPenTool size={24} />,
        title: "Tailored Control Logic",
        description: "Optimized process parameters and machine-specific interface design."
    },
    {
        icon: <LuZap size={24} />,
        title: "Supports Legacy + New GeneratioN",
        description: "Perfect for OEM production and retrofit modernization."
    },
    {
        icon: <LuWifi size={24} />,
        title: "Smart Integrations",
        description: "Wi-Fi, data logging, open-loop/closed-loop drivers, and precise motion control."
    }
];

const matchedSolutionsData = [
    {
        application: "Injection Molding",
        models: "SG101, SV121, SV84, SS57, SUPER, SSB"
    },
    {
        application: "Blow Molding",
        models: "FLEXEM SERIES, SSB"
    },
    {
        application: "Packaging Automation",
        models: "FLEXEM, CUSTOM HMI"
    },
    {
        application: "Number of Keys",
        models: "TAILORED HMI SCREENS, SCADA MODULES"
    }
];

export default function ApplicationsPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/application/bg.png"
                badge="PRECISION AUTOMATION SOLUTIONS"
                title={<>Applications Powered by <span className="text-[#8ed3e3]">Precision Automation</span></>}
                description={[
                    "From machine control to real-time monitoring, Vignan systems are designed to enhance performance, improve efficiency, and bring intelligence to industrial operations.",
                    "From plastics processing to rubber moulding machinery, our controllers, HMIs, driver cards, and retrofit systems deliver stable, intelligent automation performance."
                ]}
                primaryBtn={{
                    text: "EXPLORE HOW VIGNAN SUPPORTS YOUR INDUSTRY.",
                    link: "#industries"
                }}
                secondaryBtn={{
                    text: "TALK TO AN ENGINEER",
                    link: "/Contact"
                }}
                showStats={false}
            />

            <CoreApplicationAreasSection />

            <CapabilityDrivenSection />

            {/* <IndustrialApplicationsGrid id="industries" items={applicationItems} /> */}

            {/* <WhyChooseVignanGrid items={whyChooseItems} /> */}

            <MatchedSolutionsTable data={matchedSolutionsData} />

            <IndustriesSection />


            <ProductAssistanceForm
                badge="CONNECT WITH US"
                title={<>Transform Your <span className="text-[#8ed3e3]">Machine Performance</span></>}
                subtitle="Whether you are upgrading legacy equipment, building a new machine line, or modernizing automation controls, VIGNAN's engineering team can help you select the right solution."
            />

        </main>
    );
}