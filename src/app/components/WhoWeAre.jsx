import React from "react";

const WhoWeAre = () => {
  return (
    <section className="relative bg-[#02101c] pb-20 z-20 -mt-34 flex justify-center px-6">
      {/* Outer Card */}
      <div className="w-full fade-in-up max-w-7xl font-outfit bg-gradient-to-b from-[#8ED3E3] to-[#09243D] rounded-lg shadow-lg text-center py-12 px-6 md:px-12 text-white">
        <p className="uppercase tracking-wider text-sm font-semibold mb-3 text-gray-200">
          Who We Are
        </p>

        <h2 className="text-4xl md:text-4xl font-bold mb-4">
          Empowering Industries with{" "}<br/>
          <span>Precision Automation.</span>
        </h2>

        <p className="text-gray-200 max-w-4xl mx-auto mb-8 leading-relaxed">
          At Vignan Electronics, we design and manufacture servo and
          hydraulic-based motion control systems, trusted by machine builders,
          OEMs, and automation specialists across industries. We help you
          maximize productivity with reliable, precision-driven solutions
          tailored for your operational needs.
        </p>

        <button className="theme-btn tracking-widest">Learn More About Us</button>
      </div>
    </section>
  );
};

export default WhoWeAre;
