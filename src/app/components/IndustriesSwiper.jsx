"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";

const slidesData = [
  {
    title: "Injection Molding (Core Focus)",
    description:
      "We provide advanced control systems for injection molding machines, ensuring precise motion control for consistent part quality, reduced cycle times, and energy-efficient operations. Vignan’s solutions empower plastic manufacturers to achieve seamless, high-speed production while maintaining quality and reliability.",
    points: [
      "Improved cycle time",
      "Consistent product quality",
      "Energy-efficient operations",
    ],
    img: "/images/injection-molding.png",
  },
  {
    title: "Blow Molding (Second Vertical)",
    description:
      "Expanding as our second vertical, Vignan offers motion control solutions for blow molding applications, ensuring accurate parison control, consistent wall thickness, and efficient production cycles to help manufacturers deliver superior container quality with minimal wastage.",
    points: [
      "Accurate parison control",
      "Consistent product quality",
      "Optimized production cycles",
    ],
    img: "/images/blow-molding.png",
  },
  {
    title: "Automation & Control Systems",
    description:
      "Our expertise extends to providing automation and control systems for industrial machinery, supporting OEMs and machine builders in enhancing machine performance, enabling smoother operations, and ensuring simplified operator interaction.",
    points: [
      "Smooth machine operations",
      "Intuitive controls",
      "Consistent performance",
    ],
    img: "/images/automation.png",
  },
  {
    title: "OEM & System Integrator Solutions",
    description:
      "Vignan partners with OEMs and system integrators, delivering motion control components and solutions tailored to specific machine configurations and industry needs, ensuring seamless integration and operational excellence.",
    points: [
      "Tailored solutions for OEM requirements",
      "Easy system integration",
      "Dependable local support",
    ],
    img: "/images/industry-oem.png",
  },
  {
    title: "Packaging Automation",
    description:
      "Vignan provides high-speed, precise motion control solutions for advanced packaging, sorting, and wrapping machinery, ensuring maximum throughput and minimal downtime.",
    points: [
      "High-speed precision",
      "Maximum throughput",
      "Minimal downtime",
    ],
    img: "/images/industry-packaging.png",
  },
  {
    title: "Plastics Ecosystem",
    description:
      "Supporting the entire plastics lifecycle, our integrated solutions cover everything from raw material processing to advanced recycling systems, promoting a circular economy.",
    points: [
      "Lifecycle integration",
      "Sustainable production",
      "Circular economy support",
    ],
    img: "/images/industry-plastics.png",
  },
];

export default function IndustriesSwiper() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full bg-[#021B3A] py-20 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1450px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        {/* === Left Swiper === */}
        <div className="w-full lg:w-1/2">
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              centeredSlides
              slidesPerView={3}
              loop={true}
              spaceBetween={30}
              speed={800}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              pagination={{
                el: ".custom-pagination",
                clickable: true,
              }}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="industry-swiper overflow-visible "
            >
              {slidesData.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div
                    className={`relative py-10 transition-all duration-500 ease-in-out ${index === activeIndex
                        ? "scale-110 opacity-100 z-20"
                        : "scale-90 opacity-60 z-10"
                      }`}
                  >
                    <div className="aspect-square overflow-visible shadow-lg">
                      <Image
                        src={slide.img}
                        alt={slide.title}
                        width={500}
                        height={500}
                        className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Pagination + Navigation Controls */}
            {/* Pagination + Navigation Controls */}
            <div className="relative flex items-center justify-center mt-4">
              {/* Left Arrow */}
              <button className="custom-prev absolute left-[45%] sm:left-[42%] md:left-[40%] text-[#8ED3E3] hover:text-[#8ED3E3]/90 transition text-xl md:text-2xl">
                ❮
              </button>

              {/* Pagination Centered */}
              <div className="custom-pagination flex justify-center gap-3"></div>

              {/* Right Arrow */}
              <button className="custom-next absolute right-[45%] sm:right-[42%] md:right-[40%] text-[#D7B264] hover:text-[#FFD37A] transition text-xl md:text-2xl">
                ❯
              </button>
            </div>
          </div>
        </div>

        {/* === Right Dynamic Content === */}
        <div className="w-full lg:w-1/2 text-white transition-all duration-500 ease-in-out">
          <h3 className="text-[#D7B264] text-xl md:text-2xl font-semibold mb-4">
            {slidesData[activeIndex].title}
          </h3>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5">
            {slidesData[activeIndex].description}
          </p>
          <ul className="text-gray-200 text-sm md:text-base space-y-2 list-disc list-inside">
            {slidesData[activeIndex].points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
