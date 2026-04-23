import React from "react";
import ProductAssistanceForm from "../components/ProductAssistanceForm";

export const metadata = {
  title: "Request a Quote — Vignan Electronics",
  description: "Get a customized quote for your industrial automation needs. Our engineers are here to assist you in choosing the right controller.",
};

export default function RequestQuotePage() {
  return (
    <main className="bg-[#02101c] pt-20">
      <ProductAssistanceForm 
        badge="GET A QUOTE"
        title={<>Request a <span className="text-[#8ed3e3]">Customized Quote</span></>}
        subtitle="Fill out the form below and our technical team will get back to you with a tailored solution for your machinery."
        showControllerSelect={true}
      />
    </main>
  );
}
