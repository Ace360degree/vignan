import { fetchProduct } from "@/lib/api";
import HeroSection from "@/app/components/product/HeroSection";
import KeyFeaturesSection from "@/app/components/product/KeyFeaturesSection";
import SpecsTableSection from "@/app/components/product/SpecsTableSection";
import ProductComponentsSection from "@/app/components/product/ProductComponentsSection";
import UseCasesSection from "@/app/components/product/UseCasesSection";
import ComparisonSection from "@/app/components/product/ComparisonSection";
import DownloadsSection from "@/app/components/product/DownloadsSection";
import IndustriesSection from "@/app/components/IndustriesSection";
import VideoShowcase from "@/app/components/VideoShowcase";
import ProductAssistanceForm from "@/app/components/ProductAssistanceForm";

export default async function ProductPage({ params }) {
    const { id } = await params;
    const product = await fetchProduct(id);

    return (
        <main className="text-white bg-[#0a0a0a]">
            <HeroSection product={product} />

            <KeyFeaturesSection product={product} />

            <SpecsTableSection product={product} />

            <ProductComponentsSection product={product} />

            <DownloadsSection product={product} />

            <ComparisonSection product={product} />

            <UseCasesSection product={product} />
            <IndustriesSection />
            <VideoShowcase />
            <ProductAssistanceForm
                badge="GET IN TOUCH"
                title={<>Request a <span className="text-[#82caf9]">Quote</span></>}
                subtitle="Tell us about your requirements and our team will get back to you with a tailored solution."
            />
        </main>
    );
}
