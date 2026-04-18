import { fetchProduct, fetchDownloads } from "@/lib/api";
import HeroSection from "@/app/components/product/HeroSection";
import ProductNavigation from "@/app/components/product/ProductNavigation";
import KeyFeaturesSection from "@/app/components/product/KeyFeaturesSection";
import SpecsTableSection from "@/app/components/product/SpecsTableSection";
import ProductComponentsSection from "@/app/components/product/ProductComponentsSection";
import UseCasesSection from "@/app/components/product/UseCasesSection";
import GlobalModelComparison from "@/app/components/GlobalModelComparison";
import DownloadsSection from "@/app/components/product/DownloadsSection";
import IndustriesSection from "@/app/components/IndustriesSection";
import VideoShowcase from "@/app/components/VideoShowcase";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";
import ComparisonSection from "@/app/components/product/ComparisonSection";

export default async function ProductPage({ params }) {
    const { id } = await params;
    const product = await fetchProduct(id);

    // Fetch and filter series documents from Download Center
    const allDownloadsGrouped = await fetchDownloads();
    const allDownloads = allDownloadsGrouped ? Object.values(allDownloadsGrouped).flat() : [];
    const seriesDownloads = product.series
        ? allDownloads.filter(doc => doc.series === product.series)
        : [];

    return (
        <main className="text-white bg-[#0a0a0a]">
            <HeroSection product={product} />

            <ProductNavigation />

            <div id="key-features"><KeyFeaturesSection product={product} /></div>

            <div id="specifications"><SpecsTableSection product={product} /></div>

            <div id="unboxing"><ProductComponentsSection product={product} /></div>

            <div id="technical-documents">
                <DownloadsSection
                    product={product}
                    seriesDownloads={seriesDownloads}
                />
            </div>

            {/* <div id="product-comparison"><GlobalModelComparison /></div> */}

            <div id="product-comparison"><ComparisonSection product={product} /></div>

            <div id="application"><UseCasesSection product={product} /></div>
            <IndustriesSection />
            {/* <div id="in-action"><VideoShowcase /></div> */}
            <ProductAssistanceForm
                badge="GET IN TOUCH"
                title={<>Request a <span className="text-[#82caf9]">Quote</span></>}
                subtitle="Tell us about your requirements and our team will get back to you with a tailored solution."
            />
        </main>
    );
}
