"use client";

import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="Hero">
      <div className="background w-screen overflow-hidden box-border bg-gradient-to-b from-[#07172c] to-[#09253d]">
        <div className="relative fade-in-up w-full h-[calc(100vh-20vh)] overflow-hidden">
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
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {/* ✅ Image centered and scaled */}
                  <div className="relative mb-20 mr-1 w-[90%] md:w-[70%] lg:w-[60%] xl:w-[85%] mx-auto aspect-[16/9] box-border">
                    <Image
                      src={img}
                      alt={`Slide ${i + 1}`}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>

                  {/* ✅ Hero Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center mb-65 text-center text-white px-6">
                    <p className="text-sm mb-6 tracking-wider border border-yellow-400  p-4 rounded-full uppercase mb-3">
                      Imagine. Inspire. Automate.
                    </p>
                    <h1 className="text-4xl font-outfit md:text-6xl font-bold mb-4">
                      Precision in <br />
                      <span className="inline-block bg-[#D7B264] px-2 leading-none">Motion</span> Control.
                    </h1>
                    <p className="max-w-xl mb-7 mt-7 text-gray-300">
                      Servo & Hydraulic Automation for Machine Builders & OEMs.
                    </p>
                    <div className="flex gap-4">
                      <button className="theme-btn tracking-widest">
                        Explore Products
                      </button>
                      <button className="px-6 py-3 tracking-widest uppercase border border-white rounded-full hover:bg-white hover:text-black transition">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Hero;
