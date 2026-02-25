import React from "react";
import ProductMainHero from "../components/ProductMainHero";
import ProductCategories from "../components/ProductCategories";
import ApplicationsSection from "../components/ApplicationsSection";
import OEMBrands from "../components/OEMBrands";
import ProductAssistanceForm from "../components/ProductAssistanceForm";

export const metadata = {
  title: "Products — Vignan",
};

export default function ProductMainPage() {
  return (
    <main className="bg-[#02101c]">
      <ProductMainHero />
      <ProductCategories />
      <ApplicationsSection />
      <OEMBrands />
      <ProductAssistanceForm />
    </main>
  );
}
