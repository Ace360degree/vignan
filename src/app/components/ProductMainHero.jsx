"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

function useInView(options = { threshold: 0.3 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current || inView) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, options);
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [options, inView]);
  return [ref, inView];
}

function CountUp({ to = 0, duration = 1200, prefix = "", suffix = "", run = false }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let start;
    const step = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / Math.max(250, duration), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * to);
      if (p < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, run]);
  return <span>{prefix}{Math.round(val).toLocaleString()}{suffix}</span>;
}

export default function ProductMainHero() {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-[#031b35] via-[#042540] to-[#021827] py-28">
      <div className="max-w-[86rem] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 px-6">
          {/* Left content */}
          <div className="w-full lg:w-1/2 text-white">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 text-xs mb-4">
              <span className="text-[11px]">EUROMAP 67 COMPLIANT</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Products Built for
              <br />
              <span className="text-[#d7b264]">Industrial Performance</span>
              <span className="inline-block ml-2 mr-2">&</span>
              <span className="text-[#8ed3e3]">Precision Automation</span>
            </h1>

            {/* <p className="text-sm text-white/80 max-w-xl mb-6">
              IOT & Robotic Controllers, drivers, retrofit systems & automation
              modules engineered for modern manufacturing.
            </p> */}

            <div className="flex items-center gap-4 mb-8">
              <Link href="#categories" className="theme-btn inline-flex items-center">
                EXPLORE CATEGORIES
              </Link>

              <Link href="/Contact" className="inline-flex items-center px-4 py-2 border border-white/30 rounded-full text-sm">
                SPEAK TO AN EXPERT
              </Link>
            </div>

            <div className="flex gap-8 items-end text-white">
              <div>
                <div className="text-3xl font-bold text-[#D7B264]">
                  <CountUp to={35} suffix=" +" run={inView} />
                </div>
                <div className="text-xs text-white/70">years of experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#D7B264]">
                  <CountUp to={500} suffix=" +" run={inView} />
                </div>
                <div className="text-xs text-white/70">Global Deployments</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#D7B264]">
                  <CountUp to={50} suffix=" +" run={inView} />
                </div>
                <div className="text-xs text-white/70">OEM Partners</div>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[820px] lg:max-w-[920px] transition-all duration-700 hover:scale-[1.02] cursor-pointer">
              {/* Neon glow bloom behind image */}
              <div className="absolute inset-0 rounded-2xl bg-[#8ed3e3] opacity-30 blur-[60px] scale-95 pointer-events-none" />
              <div className="absolute inset-0 rounded-2xl bg-[#8ed3e3] opacity-20 blur-[100px] pointer-events-none" />
              <Image
                src="/images/product-main/products.png"
                alt="Product"
                width={920}
                height={600}
                className="relative w-full h-auto rounded-4xl object-contain drop-shadow-[0_0_18px_rgba(142,211,227,1)] drop-shadow-[0_0_45px_rgba(142,211,227,0.7)]"
              />
            </div>
          </div>
        </div>
      </div>
      {/* removed decorative overlay for a clean image look */}
    </section>
  );
}
