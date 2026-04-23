"use client";

import React from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import MobileSlider from "./MobileSlider";

const Hero = () => {
  const products = [
    { img: "/images/homepage/final/sg101 + iob 32.png", href: "/product/1" },
    { img: "/images/homepage/final/sg12 and ob 40.png", href: "/product/18" },
    { img: "/images/homepage/final/ss57 and iob 32.png", href: "/product/6" },
    { img: "/images/homepage/final/sv 121 & iob 40.png", href: "/product/2" },
    { img: "/images/homepage/final/sv7 and sv7 iob.png", href: "/product/19" },
    { img: "/images/homepage/final/sv84 and sv84 iob.png", href: "/product/5" },
    { img: "/images/homepage/final/sa50.png", href: "/product/20" },
    { img: "/images/homepage/final/ssb.png", href: "/product/7" },
    { img: "/images/homepage/final/super.png", href: "/product/3" },
    { img: "/images/homepage/final/FLEXEM Single Station Screen and flexem iob.png", href: "/product/4" },
    { img: "/images/homepage/final/FLEXEM Double Station Station Screen and flexem iob.png", href: "/product/29" },
  ];

  return (
    <div className="Hero mt-20 relative">
      <MobileSlider />

      <div className="background w-screen overflow-hidden box-border bg-gradient-to-b from-[#07172c] to-[#09253d]">
        <div className="relative fade-in-up w-full min-h-[500px] md:min-h-0 xl:min-h-[calc(100vh-12vh)] pt-10 pb-20 md:pt-0 md:pb-32 xl:pb-32 overflow-hidden flex flex-col justify-center">

          {/* ✅ Static Background Layer (Machine & Arrow) - Hidden on Tablet (incl. iPad Pro), Visible on Desktop (xl+) */}
          <div className="absolute hidden xl:block top-[44%] right-10 -translate-y-1/2 w-[40%] h-full z-0 pointer-events-none opacity-100">
            <Image
              src="/images/homepage/bg-right.png"
              alt="Machine Diagram"
              fill
              className="object-contain object-right scale-90"
              priority
            />
          </div>

          {/* ✅ Hero Container: Product | Text | Space */}
          <div className="relative z-10 w-full md:h-full max-w-[1600px] mx-auto px-6 md:px-20 flex flex-col md:flex-row-reverse xl:flex-row items-center justify-center md:justify-between gap-6 xl:gap-10">

            {/* ⬅️ Product Carousel - (Right on Tablet, Left on Desktop) */}
            <div className="w-full hidden md:block md:w-[40%] xl:w-[32%] h-[400px] md:h-[550px] xl:h-[600px] relative mt-16 md:mt-0 flex items-center justify-center">
              <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                className="h-full w-full custom-hero-swiper"
              >
                {products.map((item, i) => (
                  <SwiperSlide key={i}>
                    <Link href={item.href} className="relative w-full h-full flex items-center justify-center block cursor-pointer group/product">
                      <div className="relative w-[100%] h-[100%] transition-transform duration-500 group-hover/product:scale-[1.02]">
                        <Image
                          src={item.img}
                          alt={`Product ${i + 1}`}
                          fill
                          className="p-4 object-contain drop-shadow-[0_0_10px_rgba(0,255,255,0.6)] scale-[1.0]"
                          priority
                        />
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* 🚀 Info Part - (Left on Tablet, Center/Right on Desktop) */}
            <div className="w-full md:mr-10 xl:-ml-20 md:mt-[-5%] md:w-[70%] xl:w-[38%] mb-30 md:mb-0  z-10 text-center md:text-left xl:text-center text-white">
              <div className="pointer-events-auto flex flex-col items-center md:items-start xl:items-center">
                <p className="text-[10px] md:text-sm mb-6 tracking-widest border border-yellow-400 p-3 md:p-3.5 rounded-full uppercase text-white whitespace-nowrap">
                  Imagine. Inspire. Automate.
                </p>
                <h1 className="text-3xl  w-[500px] sm:text-4xl md:text-5xl xl:text-6xl font-bold mb-4 font-outfit leading-tight xl:leading-none">
                  Precision in <br />
                  <span className="inline-block bg-[#D7B264] px-2 leading-tight">Motion</span> Control.
                </h1>
                <p className="max-w-xl mb-7 mt-4 text-xs md:text-base xl:text-lg text-gray-300 font-medium">
                  Servo & Hydraulic Automation for <br />Machine Builders & OEMs.
                </p>
                <div className="flex gap-3 md:gap-4 flex-wrap justify-center md:justify-start xl:justify-center">
                  <Link href="/product-main" className="theme-btn tracking-widest text-[10px] md:text-xs px-6 py-3 text-center inline-block">
                    Explore Products
                  </Link>
                  <Link href="/about" className="px-6 py-3 text-[10px] md:text-xs tracking-widest uppercase border border-white rounded-full hover:bg-white hover:text-black transition inline-block font-bold">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            {/* ➡️ Right Section: Spacer for Desktop Machine Visibility */}
            <div className="hidden xl:block xl:w-[30%] h-1 shrink-0"></div>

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