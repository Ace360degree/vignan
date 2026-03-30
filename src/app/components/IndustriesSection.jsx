"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function IndustriesSection() {
  const swiperRef = useRef(null);
  const [activeTag, setActiveTag] = useState("Injection Molding");

  const industries = [
    {
      src: "/images/industry1.png",
      title: "Injection Molding",
      subtitle: "Precision controllers designed for accuracy, consistency & cycle-optimization."
    },
    {
      src: "/images/industry2.png",
      title: "Blow Molding",
      subtitle: "Advanced solutions for efficient and precise blow molding processes."
    },
    {
      src: "/images/industry3.png",
      title: "Rubber Molding",
      subtitle: "Robust control systems tailored for rubber component manufacturing."
    },
    {
      src: "/images/industry-oem.png",
      title: "OEMs & System Integrators",
      subtitle: "Tailored components and control solutions designed for seamless machine integration."
    },
    {
      src: "/images/industry-packaging.png",
      title: "Packaging Automation",
      subtitle: "High-speed, precise control for advanced packaging and sorting machinery."
    },
    {
      src: "/images/industry-plastics.png",
      title: "Plastics Ecosystem",
      subtitle: "Integrated solutions supporting the entire plastics lifecycle from production to recycling."
    },
    {
      src: "/images/industry1.png",
      title: "Injection Molding",
      subtitle: "Precision controllers designed for accuracy, consistency & cycle-optimization."
    },
    {
      src: "/images/industry2.png",
      title: "Blow Molding",
      subtitle: "Advanced solutions for efficient and precise blow molding processes."
    },
    {
      src: "/images/industry3.png",
      title: "Rubber Molding",
      subtitle: "Robust control systems tailored for rubber component manufacturing."
    },
    {
      src: "/images/industry-oem.png",
      title: "OEMs & System Integrators",
      subtitle: "Tailored components and control solutions designed for seamless machine integration."
    },
    {
      src: "/images/industry-packaging.png",
      title: "Packaging Automation",
      subtitle: "High-speed, precise control for advanced packaging and sorting machinery."
    },
    {
      src: "/images/industry-plastics.png",
      title: "Plastics Ecosystem",
      subtitle: "Integrated solutions supporting the entire plastics lifecycle from production to recycling."
    },
  ];

  const tags = [
    "Injection Molding",
    "Blow Molding",
    "Rubber Molding",
    "OEMs & System Integrators",
    "Packaging Automation",
    "Plastics Ecosystem",
  ];

  // Handle tag click
  const handleTagClick = (tag) => {
    setActiveTag(tag);
    const slideIndex = industries.findIndex((item) => item.title === tag);
    if (swiperRef.current && slideIndex !== -1) {
      swiperRef.current.slideToLoop(slideIndex, 500);
    }
  };

  return (
    <section className="relative bg-[#09243d] text-white py-20 overflow-hidden">
      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Header container */}
      <div className="relative fade-in-up max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 text-left">
        <p className="text-xs uppercase text-yellow-400 tracking-widest mb-2">
          Industries We Serve
        </p>
        <h2 className="text-3xl md:text-5xl font-semibold mb-6">We support</h2>

        {/* Tags */}
        <div className="flex flex-wrap justify-start gap-3 mb-10">
          {tags.map((tag, index) => (
            <button
              key={index}
              onClick={() => handleTagClick(tag)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all
                ${activeTag === tag
                  ? "bg-black text-white uppercase shadow-lg scale-105"
                  : "theme-btn bg-[#0e2438] "
                }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Full-width Swiper */}
      <div className="relative fade-in-up w-screen left-1/2 right-1/2 -mx-[50vw]">
        <Swiper
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".swiper-next",
            prevEl: ".swiper-prev",
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mySwiper px-6 md:px-12 lg:px-20"
        >
          {industries.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative rounded-2xl overflow-hidden group">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl md:text-2xl font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-300 leading-snug opacity-90">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Navigation + Button */}
      <div className="relative max-w-[1400px] mx-auto mt-10 flex flex-col md:flex-row items-start md:items-center justify-center gap-6 px-6 md:px-12 lg:px-20">
        <div className="flex gap-3">
          <button className="swiper-prev w-10 h-10 rounded-full bg-white hover:bg-white/80 text-black text-lg transition">
            ←
          </button>
          <button className="swiper-next w-10 h-10 rounded-full bg-white hover:bg-white/80 text-black text-lg font-bold transition">
            →
          </button>
        </div>

        <Link href="/industries" className="theme-btn tracking-widest">
          Explore Industries
        </Link>
      </div>
    </section>
  );
}
