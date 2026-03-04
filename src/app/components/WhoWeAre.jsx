import Link from "next/link";
import React from "react";

const WhoWeAre = () => {
  return (
    <section className="relative bg-[#02101c] pb-20 pt-20 z-20 -mt-34 flex justify-center px-6">
      <div className="w-full fade-in-up max-w-7xl font-outfit grid gap-6 md:grid-cols-2">
        {/* WHO WE ARE */}
        <div className="bg-gradient-to-b from-[#8ED3E3] to-[#09243D] rounded-2xl shadow-lg text-white p-8 md:p-10 flex flex-col justify-between">
          <div>
            <p className="uppercase tracking-wider text-xs md:text-sm font-semibold mb-3 text-gray-100">
              Who We Are
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
              Powering India’s Most
              <br />
              Demanding Machines.
            </h2>

            <p className="text-gray-100 text-sm md:text-base leading-relaxed">
              At Vignan Electronics, we design and manufacture advanced
              motion-control systems, HMIs, and automation solutions trusted by
              OEMs, machine builders, and factories across India. With 30+ years
              of engineering excellence, our solutions deliver unmatched
              reliability, long-term performance, and measurable efficiency
              gains.
            </p>
          </div>

          <div className="mt-6">
            <Link href="/Solutions" className="theme-btn tracking-widest text-xs md:text-sm">
              Explore Solutions
            </Link>
          </div>
        </div>

        {/* WHAT WE DO */}
        <div className="bg-gradient-to-b from-[#D7B264] to-[#2A1A10] rounded-2xl shadow-lg text-white p-8 md:p-10 flex flex-col justify-between">
          <div>
            <p className="uppercase tracking-wider text-xs md:text-sm font-semibold mb-3 text-gray-100">
              What We Do
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
              Empowering Industries with
              <br />
              Precision Automation.
            </h2>

            <p className="text-gray-100 text-sm md:text-base leading-relaxed mb-4">
              From injection molding and blow molding to packaging, material
              handling, and customized retrofits — our controllers and
              electronics power thousands of machines running 24/7 across India.
            </p>

            <p className="text-gray-100 text-sm md:text-base leading-relaxed">
              Our mission is simple: build intelligent, reliable, and
              cost-effective automation that helps factories operate smarter,
              safer, and more efficiently.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 items-center">
            <Link href="/applications" className="tracking-widest text-xs md:text-sm rounded-full border border-[#F5F0E6] text-[#8ED3E3] px-8 py-3 font-semibold bg-transparent hover:bg-white/5 transition-colors uppercase">
              DISCOVER OUR CAPABILITIES
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
