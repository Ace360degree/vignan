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
                    "/images/homepage/final/FLEXEM Double Station Station Screen and flexem iob.png",
                    "/images/homepage/final/FLEXEM Single Station Screen and flexem iob.png",
                    "/images/homepage/final/sa50.png",
                    "/images/homepage/final/sg101 + iob 32.png",
                    "/images/homepage/final/sg12 and ob 40.png",
                    "/images/homepage/final/ss57 and iob 32.png",
                    "/images/homepage/final/ssb.png",
                    "/images/homepage/final/super.png",
                    "/images/homepage/final/sv 121 & iob 40.png",
                    "/images/homepage/final/sv7 and sv7 iob.png",
                    "/images/homepage/final/sv84 and sv84 iob.png"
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
