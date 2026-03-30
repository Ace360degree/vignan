"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

function useInView(options = { threshold: 0.25 }) {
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

function CountUp({ to = 0, duration = 900, prefix = "", suffix = "", run = false }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let start;
    const step = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / Math.max(200, duration), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * to);
      if (p < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, run]);
  return <span>{prefix}{Math.round(val).toLocaleString()}{suffix}</span>;
}

export default function AboutHeart() {
  const [ref, inView] = useInView();

  const stats = [
    { to: 50, suffix: "+", label: "Engineers" },
    { to: 20, suffix: "+", label: "R&D Team" },
    { to: 100, suffix: "+", label: "Total Staff" },
  ];

  return (
    <section className="bg-[#02101c] py-20 px-6 font-outfit relative overflow-hidden">
      <div className="container fade-in-up max-w-screen-xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 px-6 md:px-12">

        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 text-left text-white">
          <p className="text-[#D7B264] text-xs uppercase font-semibold tracking-widest mb-2">Our People</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Heart of <span className="text-[#F7C657]">Vignan</span>
          </h2>
          <p className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-6">
            Behind every Vignan product is a passionate team of engineers, designers, researchers, and support professionals committed to delivering reliable automation to the world.
          </p>

          <div ref={ref} className="flex items-center gap-4">
            {stats.map((s, i) => (
              <div key={i} className="min-w-[110px] bg-transparent border border-[#D7B264] rounded-lg py-4 px-5 flex flex-col items-center justify-center">
                <div className="text-2xl md:text-3xl font-extrabold text-white mb-1">
                  <CountUp to={s.to} suffix={s.suffix} run={inView} />
                </div>
                <div className="text-sm text-white/80">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Link href="/careers" className="inline-block bg-gradient-to-r from-[#3ea3d6] to-[#f6b88f] text-white px-6 py-2 rounded-full text-sm">
              LIFE @ VIGNAN
            </Link>
          </div>
        </div>

        {/* Right: Image */}
        <div className="relative w-full md:w-1/2 flex justify-center md:justify-end group cursor-pointer">
          <div className="relative w-full max-w-[600px] overflow-hidden shadow-2xl rounded-[2.5rem] opacity-70 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.02]">
            <Image
              src="/images/about/business-people-meeting 1.png"
              alt="Vignan Team"
              width={800}
              height={600}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
