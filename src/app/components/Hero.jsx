"use client";

import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import MobileSlider from "./MobileSlider";

const Hero = () => {
  return (
    <div className="Hero mt-20">
      {/* Mobile Slider - Shows only on mobile */}
      <MobileSlider />

      <div className="background w-screen overflow-hidden box-border bg-gradient-to-b from-[#07172c] to-[#09253d]">
        <div className="relative fade-in-up w-full h-auto md:h-[calc(100vh-20vh)] pb-52 md:pb-0 overflow-hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="h-full w-full overflow-x-hidden"
          >
            {[
              "/images/Group.png",
              "/images/Group.png",
              "/images/Group.png",
            ].map((img, i) => (
              <SwiperSlide key={i}>
                <div className="relative w-full h-full flex flex-col items-center md:items-end lg:items-center justify-center">
                  {/* ✅ Image centered and scaled */}
                  <div className="relative mb-20 w-[90%] md:w-[70%] lg:w-[60%] xl:w-[85%] md:mr-0 md:ml-auto mx-auto aspect-[16/9] box-border hidden md:block">
                    <Image
                      src={img}
                      alt={`Slide ${i + 1}`}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* ✅ Static Hero Content */}
          <div className="relative md:absolute mt-10 md:-mt-70 inset-0 flex flex-col items-center md:items-start lg:items-center justify-center z-10 text-center md:text-left lg:text-center text-white px-6 md:pl-12 lg:px-6 pointer-events-none">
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
        </div>
      </div>
    </div>
  );
};

export default Hero;
