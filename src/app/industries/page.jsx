"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import IndustriesIntro from "@/app/components/IndustriesIntro";
import IndustriesGrid from "@/app/components/IndustriesGrid";
import IndustriesWhyChoose from "@/app/components/IndustriesWhyChoose";
import IndustriesInjectionMolding from "@/app/components/IndustriesInjectionMolding";
import IndustriesSection from "@/app/components/IndustriesSection";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";

export default function IndustriesPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/industries/bg.png"
                badge="POWERING DIVERSE SECTORS"
                title={<>Industries We <span className="text-[#8ed3e3]">Serve</span></>}
                description={[
                    "At vignan electronics, we power a wide spectrum of industries with high-performance hmis, automation controllers, retrofit systems, and electronic drivers engineered for precision, consistency, and long-term reliability.",
                    "Our solutions help OEMs, machine builders, and manufacturers elevate productivity, reduce downtime, and achieve superior control across mission-critical operations."
                ]}
                primaryBtn={{
                    text: "EXPLORE APPLICATIONS",
                    link: "/applications"
                }}
                secondaryBtn={{
                    text: "TALK TO EXPERT",
                    link: "/Contact"
                }}
                showStats={false}
            />

            <IndustriesIntro />

            <IndustriesGrid />

            <IndustriesWhyChoose />

            <IndustriesInjectionMolding />
            <IndustriesSection />

            <ProductAssistanceForm
                id="contact"
                badge="CONNECT WITH US"
                title={<>Looking to improve your <span className="text-[#8ed3e3">machine performance or modernize your industry operations with precision automation?</span></>}
                subtitle="Our engineering experts can help you select the right control solution for your machinery and production goals."
                formTitle="REQUEST A CONSULTATION"
            />
        </main>
    );
}
