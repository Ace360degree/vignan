import Image from "next/image";
import Hero from "./components/Hero";
import WhoWeAre from "./components/WhoWeAre";
import Philosophy from "./components/Philosophy";
import ExploreProducts from "./components/ExploreProducts";
import StatsBar from "./components/StatsBar";
import ExpoGallery from "./components/ExpoGallery";
import IndustriesSection from "./components/IndustriesSection";
import WhyVignan from "./components/WhyVignan";
import BlogsInsights from "./components/BlogsInsights";

export default async function Home() {
  return (
    <div className="w-screen font-outfit overflow-x-hidden">
      <Hero
        title="Precision in"
        highlight="Motion Control."
        subtitle="Servo & Hydraulic Automation for Machine Builders & OEMs."
        mainImage="/images/SG101 Model img 1.png"
        secondaryImage="/images/Rectangle 60.png"
      />
      <WhoWeAre />
      <Philosophy />
      <ExploreProducts />
      <StatsBar />
      <ExpoGallery />
      <IndustriesSection />
      <WhyVignan />
      <BlogsInsights />
    </div>
  );
}