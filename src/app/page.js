import Image from "next/image";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <div className="w-screen">
      <Hero
        title="Precision in"
        highlight="Motion Control."
        subtitle="Servo & Hydraulic Automation for Machine Builders & OEMs."
        mainImage="/images/SG101 Model img 1.png"
        secondaryImage="/images/Rectangle 60.png"
      />
    </div>
  );
}
