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
                    "/images/mobile/Group 109.png",
                    "/images/mobile/Group 109.png",
                    "/images/mobile/Group 109.png",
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
