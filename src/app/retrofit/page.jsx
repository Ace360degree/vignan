"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import BrandGrid from "@/app/components/BrandGrid";
import CommonFeatureGrid from "@/app/components/CommonFeatureGrid";
import SupportedBrands from "@/app/components/SupportedBrands";
import RetrofitPackageSection from "@/app/components/RetrofitPackageSection";
import RetrofitApplications from "@/app/components/RetrofitApplications";
import RetrofitComparison from "@/app/components/RetrofitComparison";
import RetrofitBenefits from "@/app/components/RetrofitBenefits";
import GlobalFootprint from "@/app/components/GlobalFootprint";
import RetrofitCaseHighlights from "@/app/components/RetrofitCaseHighlights";
import RetrofitDownloads from "@/app/components/RetrofitDownloads";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import {
    FaMicrochip, FaCogs, FaGlobe, FaHistory, FaBullseye,
    FaChartPie, FaBolt, FaShieldAlt, FaDesktop, FaWifi,
    FaChartLine, FaUsb, FaClock
} from "react-icons/fa";

export default function RetrofitPage() {
    const retrofitStats = [
        {
            icon: <FaMicrochip />,
            label: "Machine Retrofitted",
            value: "500+"
        },
        {
            icon: <FaCogs />,
            label: "Years Experience",
            value: "35+"
        },
        {
            icon: <FaGlobe />,
            label: "Countries Served",
            value: "15+"
        }
    ];

    const whyRetrofitItems = [
        {
            icon: <FaHistory size={36} />,
            title: "Extend Machine Life",
            description: "Modernize existing machines and avoid heavy capital investment in new equipment."
        },
        {
            icon: <FaBullseye size={36} />,
            title: "Improve Accuracy & Efficiency",
            description: "Achieve better repeatability, reduced scrap, and smoother machine control."
        },
        {
            icon: <FaChartPie size={36} />,
            title: "Smart Monitoring & Reporting",
            description: "Enable IoT-ready monitoring, error reporting, production logs, and real-time diagnostics."
        },
        {
            icon: <FaBolt size={36} />,
            title: "Faster, More Stable Cycles",
            description: "Advanced controllers deliver consistent cycle times and improved molding quality."
        },
        {
            icon: <FaMicrochip size={36} />,
            title: "Compatible with Multiple OEM Brands",
            description: "We retrofit a wide range of global machine manufacturers."
        },
        {
            icon: <FaClock size={36} />,
            title: "Quick Installation & Minimal Downtime",
            description: "Retrofit kits are designed for fast commissioning with limited production interruption."
        }
    ];

    const keyFeaturesItems = [
        {
            icon: <FaDesktop size={36} />,
            title: "Rich Graphical HMI",
            description: "10.1\" high-resolution (1024×600, 16.2M colors) display ensures clarity and an enhanced UI experience."
        },
        {
            icon: <FaWifi size={36} />,
            title: "WiFi / IoT Enabled",
            description: "Remote monitoring, daily report management, and in-depth SPC analytics over Wi-Fi connectivity."
        },
        {
            icon: <FaChartLine size={36} />,
            title: "Real-Time Monitoring",
            description: "Live visualization of machine parameters including cycle time, pressure, temperature, status, alarms & energy consumption."
        },
        {
            icon: <FaCogs size={36} />,
            title: "Multi-Stage Execution Control",
            description: "Digital & proportional outputs programmable for each execution stage."
        },
        {
            icon: <FaShieldAlt size={36} />,
            title: "Rugged Industrial Build",
            description: "ABS shock-absorbing enclosure designed for long-term industrial use."
        },
        {
            icon: <FaUsb size={36} />,
            title: "USB & SD Storage Support",
            description: "On-field data transfer & calibration; optional 20GB long-term data retention module."
        }
    ];

    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/retrofit/bg.png"
                badge="RETROFIT SOLUTIONS"
                title={<>Upgrade Legacy Machines with <span className="text-[#8ed3e3]">Automation Machines</span></>}
                description={[
                    "Vignan's retrofit solutions extend the life and capabilities of pre-running machines by integrating advanced PLCs, HMIs, sensor interfaces, and digital automation modules.",
                    "Achieve greater precision, improved safety, and higher productivity — without replacing your entire machine."
                ]}
                primaryBtn={{
                    text: "REQUEST A RETROFIT EVALUATION",
                    link: "/Contact"
                }}
                secondaryBtn={{
                    text: "CONTACT ENGINEERING TEAM",
                    link: "/Contact"
                }}
                showStats={true}
                stats={retrofitStats}
                rightContent={
                    <div className="backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-white/10 fade-in-up">
                        <BrandGrid />
                    </div>
                }
            />

            <CommonFeatureGrid
                badge="ADVANTAGES"
                title="Why Retrofit?"
                description="Transform your legacy equipment into high-performance assets with our comprehensive retrofit solutions."
                items={whyRetrofitItems}
            />
            <SupportedBrands />
            <RetrofitPackageSection />
            <GlobalFootprint />
            <RetrofitApplications />
            <RetrofitBenefits />
            <RetrofitComparison />
            <RetrofitCaseHighlights />
            <RetrofitDownloads />
            <ProductAssistanceForm
                badge="GET STARTED TODAY"
                title={<>Upgrade Your Machine with Modern Automation <span className="text-[#8ed3e3]">— Without Replacing It</span></>}
                subtitle="Our engineering team will evaluate your machine and recommend an ideal retrofit package tailored to your production needs."
                showControllerSelect={true}
            />
        </main>
    );
}
