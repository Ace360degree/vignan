"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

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
                    { img: "/images/homepage/final/FLEXEM Double Station Station Screen and flexem iob.png", href: "/product/29" },
                    { img: "/images/homepage/final/FLEXEM Single Station Screen and flexem iob.png", href: "/product/4" },
                    { img: "/images/homepage/final/sa50.png", href: "/product/20" },
                    { img: "/images/homepage/final/sg101 + iob 32.png", href: "/product/1" },
                    { img: "/images/homepage/final/sg12 and ob 40.png", href: "/product/18" },
                    { img: "/images/homepage/final/ss57 and iob 32.png", href: "/product/6" },
                    { img: "/images/homepage/final/ssb.png", href: "/product/7" },
                    { img: "/images/homepage/final/super.png", href: "/product/3" },
                    { img: "/images/homepage/final/sv 121 & iob 40.png", href: "/product/2" },
                    { img: "/images/homepage/final/sv7 and sv7 iob.png", href: "/product/19" },
                    { img: "/images/homepage/final/sv84 and sv84 iob.png", href: "/product/5" }
                ].map((item, i) => (
                    <SwiperSlide key={i}>
                        <Link href={item.href} className="relative w-full h-full flex items-center justify-center block">
                            <div className="relative w-full h-full">
                                <Image
                                    src={item.img}
                                    alt={`Mobile Slide ${i + 1}`}
                                    fill
                                    className="object-contain"
                                    priority={i === 0}
                                />
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default MobileSlider;
