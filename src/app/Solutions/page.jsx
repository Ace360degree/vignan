"use client";

import React from "react";
import CommonHero from "@/app/components/CommonHero";
import SolutionsEngineeringSection from "@/app/components/SolutionsEngineeringSection";
import SolutionsCapabilities from "@/app/components/SolutionsCapabilities";
import SolutionsWhyChoose from "@/app/components/SolutionsWhyChoose";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";

export default function SolutionsPage() {
  return (
    <main className="bg-[#02101c]">
      <CommonHero
        backgroundImage="/images/solutions/bg.png"
        badge="ENGINEERING EXCELLENCE"
        title={<>Solutions for <span className="text-[#8ed3e3]">Intelligent Automation</span></>}
        description={[
          "powering industries with intelligent, reliable, and customizable automation solutions.",
          "At Vignan Electronics, we support machine builders, OEMs, and manufacturers with advanced control systems, embedded electronics, IoT-enabled automation, and engineering services—designed to maximize operational efficiency, reliability, and long-term performance."
        ]}
        primaryBtn={{
          text: "EXPLORE PRODUCTS",
          link: "/product-main" // Assuming a products page exists or will be created
        }}
        secondaryBtn={{
          text: "TALK TO AN ENGINEER",
          link: "/Contact"
        }}
        showStats={false}
      />
      <SolutionsEngineeringSection />
      <SolutionsCapabilities />
      <SolutionsWhyChoose />
      <ProductAssistanceForm
        badge="CONNECT WITH US"
        title={<>Let's Build Smarter <span className="text-[#8ed3e3]">Machines Together</span></>}
        subtitle="Whether you're upgrading an existing machine or designing a new automation system, our team can help you create reliable, high-performance solutions tailored to your needs."
        formTitle="REQUEST A CONSULTATION"
      />
    </main>
  );
}
