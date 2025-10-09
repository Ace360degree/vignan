import React from "react";
import Image from "next/image";

const ExploreProducts = () => {
  return (
    <section className="bg-[#07172c] text-white py-24 ">
      {/* 👇 left ~64% / right ~36% */}
      <div className="max-w-6xl mx-auto fade-in-up grid grid-cols-1 lg:grid-cols-[64%_36%] gap-12 items-start px-6 md:px-8">
        {/* LEFT (wider) */}
        <div className="min-w-0 space-y-10">
          <div className="bg-white rounded-xl p-4 px-8 shadow-lg">
            <Image
              src="/images/products.png"
              alt="Product Showcase"
              width={1200}
              height={600}
              className="w-full h-auto object-contain rounded-lg"
              priority
            />
          </div>

          <div className="text-center lg:text-left">
            <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-2">
              Engineered For You
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">Explore Products</h2>
            <p className="text-gray-300 max-w-2xl lg:max-w-none mt-3 leading-relaxed">
              Discover our advanced range of HMIs, controllers, and customized<br/>
              automation systems engineered for motion-intensive industries.
            </p>
            <button className="theme-btn uppercase tracking-widest text-xs mt-6">
              See All Products
            </button>
          </div>
        </div>

        {/* RIGHT (slimmer) */}
        <div className="min-w-0 space-y-8 h-full flex flex-col justify-center gap-4">
          <div className="relative rounded-xl p-6 bg-[#8ED3E3] text-[#07172c] shadow-md">
            <button className="absolute group top-4 right-4 rounded-full p-4 bg-[#0d273f] text-white border border-white/20">
              <svg className="transition-transform duration-200 group-hover:scale-130" width="30" height="30" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M17 7H9M17 7V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="flex flex-col gap-10">
              <h3 className="text-xl font-semibold">
                Injection Molding Machine
                <br /> HMIs
              </h3>
              <p className="mt-2 text-sm leading-relaxed">
                Our HMIs for injection molding machines provide intuitive
                control, precise motion management, and reliable operation to
                maximize productivity while ensuring consistent product quality.
              </p>
            </div>
          </div>

          <div className="relative rounded-xl p-6 bg-[#D7B264] text-[#07172c] shadow-md">
            <button className="absolute group top-4 right-4 rounded-full p-4 bg-[#0d273f] text-white border border-white/20 ">
              <svg className="transition-transform duration-200 group-hover:scale-130" width="30" height="30" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M17 7H9M17 7V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="flex flex-col gap-10">
              <h3 className="text-xl font-semibold">
                Blow Molding Machine<br/> HMIs
              </h3>
              <p className="mt-2 text-sm leading-relaxed">
                Designed to support efficient blow molding operations, our HMIs
                ensure accurate parison control, consistent wall thickness, and
                smooth process monitoring for enhanced productivity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreProducts;
