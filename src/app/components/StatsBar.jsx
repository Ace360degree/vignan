"use client";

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

export default function StatsBar() {
  const [ref, inView] = useInView();

  const stats = [
    { to: 35, suffix: "+", label: "YEARS OF EXPERTISE" },
    { to: 1000, suffix: "+", label: "INSTALLATIONS ANNUALLY" },
    { to: 30, suffix: "%", label: "ANNUAL GROWTH" },
    { to: 50, suffix: "+", label: "OEM & MACHINE BUILDER PARTNERSHIPS" },
    { to: 20, suffix: "+", label: "CITIES ACROSS GLOBE & INDIA" },
  ];

  return (
    <section className="w-full">
      <div
        ref={ref}
        className="
          w-full
          bg-[linear-gradient(90deg,#2974B3_0%,#2F77BD_30%,#5BA8CF_65%,#97D0DA_100%)]
          shadow-lg border-y border-white/10
        "
      >
        <div className="max-w-7xl fade-in-up mx-auto px-4 sm:px-6 lg:px-10">
          <div
            className="
              grid grid-cols-2 md:grid-cols-5
              divide-y-0 md:divide-y-0 md:divide-x divide-white/30
              text-white py-12 sm:py-16 md:py-10 font-outfit
            "
          >
            {stats.map((s, i) => (
              <div
                key={i}
                className="
                  flex flex-col items-center justify-center text-center
                  px-6 sm:px-8 py-6 sm:py-8 md:py-4
                "
              >
                <div className="text-5xl sm:text-6xl md:text-5xl font-extrabold leading-none">
                  <CountUp to={s.to} suffix={s.suffix} run={inView} />
                </div>
                <div className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-[11px] tracking-widest uppercase text-white/80 max-w-[180px]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
