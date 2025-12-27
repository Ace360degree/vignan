"use client";

import Image from "next/image";

export default function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Industrial Automation for Plastics",
      img: "/images/automation-plastics.png", // Update with your image paths
    },
    {
      title: "Embedded System Design",
      img: "/images/embedded-system-design.png",
    },
    {
      title: "Smart Factory & IoT Integration",
      img: "/images/smart-factory-iot.png",
    },
    {
      title: "Energy Monitoring & Optimization",
      img: "/images/energy-monitoring.png",
    },
    {
      title: "Data Logging & Remote Diagnostics",
      img: "/images/data-logging.png",
    },
    {
      title: "Firmware Upgrades & Custom UI",
      img: "/images/firmware-upgrades.png",
    },
  ];

  return (
    <section className="w-full bg-[#021B3A] py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#D7B264] mb-12">
          Our Capabilities Include:
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20">
          {capabilities.map((capability, index) => (
            <div key={index}>
              <Image
                src={capability.img}
                alt={capability.title}
                width={400}
                height={300}
                className="object-cover w-full h-auto"
              />
              <h3 className="text-xl font-medium text-white mt-4">{capability.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
