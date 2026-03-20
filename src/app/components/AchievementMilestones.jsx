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

const stats = [
  { to: 35, suffix: "+", label: "years of engineering excellence" },
  { to: 1000, suffix: "+", label: "OEM deployments" },
  { to: 40, suffix: "+", label: "global supply regions" },
  { to: 15, suffix: "%", label: "R&D Investment" },
];

const AchievementMilestones = () => {
  const [ref, inView] = useInView();

  return (
    <section className="relative w-full bg-[#02101c] py-20 px-6 font-outfit overflow-hidden">
      {/* Background Grid Pattern */}
      {/* <div className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(#1e5b8c 2px, transparent 2px), linear-gradient(90deg, #1e5b8c 2px, transparent 2px)`,
          backgroundSize: '60px 60px'
        }}>
      </div> */}

      <div className="max-w-[1500px] fade-in-up mx-auto flex flex-col lg:flex-row items-start gap-10 relative z-10">
        {/* Left: Title and Description */}
        <div className="flex-1 min-w-[320px] max-w-lg md:max-w-xl lg:pl-12">
          <p className="text-[#D7B264] text-xs uppercase font-semibold tracking-widest mb-2">Our Achievements</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Awards, <span className="text-[#2884c6]">Milestones &</span><br />Achievements
          </h2>
          <p className="text-white/90 text-base md:text-lg font-light leading-relaxed">
            Innovation powers Vignan's growth. Our dedicated R&D team focuses on creating future-ready solutions that deliver measurable improvements in machine productivity and user experience.
          </p>
        </div>
        {/* Right: Stats Grid */}
        <div ref={ref} className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          {stats.map((s, i) => (
            <div key={i}
              className="bg-[#8fdaed] rounded-md drop-shadow-sm flex flex-col justify-center items-start px-10 py-9 min-h-[150px] md:min-h-[180px] lg:min-h-[190px] mb-1">
              <span className="text-[#2878d9] font-extrabold text-5xl md:text-6xl mb-3"><CountUp to={s.to} suffix={s.suffix} run={inView} /></span>
              <span className="text-[#06263a] text-lg md:text-xl font-medium leading-snug">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementMilestones;

