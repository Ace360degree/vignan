"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const MobileSlider = () => {
    return (
        <div className="md:hidden w-full bg-[#07172c]">
            <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                className="w-full h-[300px]"
            >
                {[
                    "/images/homepage/slider-images/Flexem 1.png",
                    "/images/homepage/slider-images/SG101NOBGL 1.png",
                    "/images/homepage/slider-images/SG101NOBGR 1.png",
                    "/images/homepage/slider-images/SG12F.png",
                    "/images/homepage/slider-images/SG12NOBG 1.png",
                    "/images/homepage/slider-images/SG12nobgL 1.png",
                    "/images/homepage/slider-images/SS57F 1.png",
                    "/images/homepage/slider-images/SS57L 1.png",
                    "/images/homepage/slider-images/SS57RL 1.png",
                    "/images/homepage/slider-images/SS7 1.png",
                ].map((img, i) => (
                    <SwiperSlide key={i}>
                        <div className="relative w-full h-full flex items-center justify-center">
                            <div className="relative w-full h-full">
                                <Image
                                    src={img}
                                    alt={`Mobile Slide ${i + 1}`}
                                    fill
                                    className="object-contain"
                                    priority={i === 0}
                                />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default MobileSlider;
