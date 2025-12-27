import React from "react";
import AboutHero from "../components/AboutHero";
import AboutDetails from "../components/AboutDetails";
import AboutHeart from "../components/AboutHeart";
import AboutPhilosophy from "../components/AboutPhilosophy";
import AboutMission from "../components/AboutMission";
import AboutVision from "../components/AboutVision";
import AboutValues from "../components/AboutValues";
import AboutRD from "../components/AboutRD";
import WhyTrustPerformance from "../components/WhyTrustPerformance";
import AchievementMilestones from "../components/AchievementMilestones";
import IndustriesSection from "../components/IndustriesSection";

export const metadata = {
  title: "About Us - Vignan Electronics",
  description:
    "Learn about Vignan Electronics, our mission, and our history of innovation in automation and control.",
};

const AboutPage = () => {
  return (
    <main className="w-full min-h-screen bg-white">
      <AboutHero />
      {/* Additional sections can be added here */}
      <AboutDetails />
      <AboutPhilosophy />
      <AboutMission />
      <AboutVision />
      <AboutValues />
      <AboutRD />
      <WhyTrustPerformance />
      <AchievementMilestones />
      <IndustriesSection />
      <AboutHeart />
    </main>
  );
};

export default AboutPage;
