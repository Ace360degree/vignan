"use client";

import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import MobileSlider from "./MobileSlider";

const Hero = () => {
  const products = [
    "/images/homepage/products/product1.png",
    "/images/homepage/products/product1.png",
  ];

  return (
    <div className="Hero mt-20 relative">
      <MobileSlider />

      <div className="background w-screen overflow-hidden box-border bg-gradient-to-b from-[#07172c] to-[#09253d]">
        <div className="relative fade-in-up w-full h-auto md:min-h-[calc(100vh-15vh)] pb-80 md:pb-32 overflow-hidden">

          {/* ✅ Static Background Layer (Machine & Arrow) - Increased size and adjusted position */}
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[65%] h-full z-0 pointer-events-none opacity-50 md:opacity-100">
            <Image
              src="/images/homepage/bg-right.png"
              alt="Machine Diagram"
              fill
              className="object-contain object-center scale-90 md:scale-95"
              priority
            />
          </div>

          {/* ✅ Hero Container: Product | Text | Space */}
          <div className="relative z-10 w-full h-full max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-center md:justify-between gap-10">

            {/* ⬅️ Left Section: Product Carousel */}
            <div className="w-full ml-10 mb-20 md:w-[35%] lg:w-[30%] h-[350px] md:h-[600px] relative mt-16 md:mt-0 flex items-center justify-center">
              <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                className="h-full w-full custom-hero-swiper"
              >
                {products.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="relative w-[85%] h-[85%]">
                        <Image
                          src={img}
                          alt={`Product ${i + 1}`}
                          fill
                          className="object-contain drop-shadow-[0_0_30px_rgba(142,211,227,0.2)]"
                          priority
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* 🚀 Center Section: Restored Info Part (The "Between" area) */}
            <div className="relative md:absolute -ml-10 mt-10 md:-mt-70 inset-0 flex flex-col items-center md:items-start lg:items-center justify-center z-10 text-center md:text-left lg:text-center text-white px-6 md:pl-12 lg:px-6 pointer-events-none">
              <div className="pointer-events-auto flex flex-col items-center md:items-start lg:items-center">
                <p className="text-xs md:text-sm mb-6 tracking-wider border border-yellow-400 p-3 md:p-4 rounded-full uppercase mb-3 text-white">
                  Imagine. Inspire. Automate.
                </p>
                <h1 className="text-4xl font-outfit md:text-5xl lg:text-6xl font-bold mb-4">
                  Precision in <br />
                  <span className="inline-block bg-[#D7B264] px-2 leading-none">Motion</span> Control.
                </h1>
                <p className="max-w-xl mb-7 mt-7 text-sm md:text-base text-gray-300">
                  Servo & Hydraulic Automation for Machine Builders & OEMs.
                </p>
                <div className="flex gap-3 md:gap-4 flex-wrap justify-center md:justify-start lg:justify-center">
                  <button className="theme-btn tracking-widest text-xs md:text-sm px-4 md:px-6">
                    Explore Products
                  </button>
                  <button className="px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm tracking-widest uppercase border border-white rounded-full hover:bg-white hover:text-black transition">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            {/* ➡️ Right Section: Spacer to make room for Machine Diagram */}
            <div className="hidden md:block md:w-[25%] lg:w-[30%] shrink-0"></div>

          </div>

          {/* Ambient Effects */}
          <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[400px] bg-[#8ed3e3]/5 blur-[200px] rounded-full pointer-events-none" />
        </div>
      </div>
    </div>
  );
};


export default Hero;
