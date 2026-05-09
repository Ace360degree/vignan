import React from "react";
import Image from "next/image";
import Link from "next/link";

const ExploreProducts = () => {
  return (
    <section className="bg-[#07172c] text-white py-24 ">
      {/* 👇 left ~50% / right ~50% */}
      <div className="max-w-[85rem] mx-auto fade-in-up grid grid-cols-1 lg:grid-cols-[50%_50%] gap-8 items-start px-6 md:px-8">
        {/* LEFT (wider) */}
        <div className="min-w-0 space-y-10">
          <div className="bg-white rounded-4xl shadow-[0_0_20px_rgba(142,211,227,0.4)] w-full">
            <Image
              src="/images/products.png"
              alt="Product Showcase"
              width={1200}
              height={600}
              className="w-full h-auto object-cover rounded-4xl"
              priority
            />
          </div>

          <div className="text-center lg:text-left">
            <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-2">
              Engineered For You
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">Explore Products</h2>
            <p className="text-gray-300 max-w-2xl lg:max-w-none mt-3 leading-relaxed">
              Discover our advanced range of HMIs, controllers, and customized<br />
              automation systems engineered for motion-intensive industries.
            </p>
            <Link href="/product-main" className="theme-btn uppercase tracking-widest text-xs mt-6 inline-block">
              See All Products
            </Link>
          </div>
        </div>

        {/* RIGHT (cards grid) */}
        <div className="min-w-0 mr-10 h-full flex items-stretch">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Electronic Drivers & Other Solutions Split Card - Mobile: 1st, Desktop: 4th */}
            <div
              className="relative rounded-xl p-5 bg-[#d7b264] text-[#07172c] shadow-md order-1 md:order-4 transition-all duration-300 hover:shadow-xl flex flex-col"
            >
              {/* Electronic Drivers Section */}
              <div className="pb-2 border-b border-[#07172c]/20 flex-1 flex flex-col">
                <h3 className="text-base md:text-lg font-bold mb-2">
                  Electronic Driver Cards
                </h3>
                <p className="text-[12px] leading-relaxed opacity-85 mb-3 flex-grow">
                  Analogue & digital cards for precise valve control and robust field I/O.
                </p>
                <Link
                  href="/electronic-driver-cards"
                  className="inline-flex items-center gap-1.5 bg-[#0d273f] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-black transition-colors uppercase tracking-wider w-fit mt-auto"
                >
                  View Details
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M7 17L17 7M17 7H9M17 7V15" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

              {/* Other Solutions Section */}
              <div className="pt-2 flex-1 flex flex-col">
                <h3 className="text-base md:text-lg font-bold mb-2">
                  Other Solutions
                </h3>
                <p className="text-[12px] leading-relaxed opacity-85 mb-3 flex-grow">
                  Custom controllers for packaging and industrial software.
                </p>
                <Link
                  href="/other-solutions"
                  className="inline-flex items-center gap-1.5 bg-[#0d273f] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-black transition-colors uppercase tracking-wider w-fit mt-auto"
                >
                  View Details
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M7 17L17 7M17 7H9M17 7V15" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Blow Molding Solutions - Mobile: 2nd, Desktop: 2nd */}
            <Link
              href="/blow-molding"
              className="group relative rounded-xl p-6 bg-[#8ed3e3] text-[#07172c] shadow-md order-2 md:order-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl no-underline"
            >
              <div className="absolute top-4 right-4 rounded-full p-3 bg-[#0d273f] text-white border border-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                <svg
                  className="transition-transform duration-300 group-hover:scale-200"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M7 17L17 7M17 7H9M17 7V15"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3">
                Blow Molding
                <br />
                Solutions
              </h3>
              <p className="mt-1 text-sm leading-relaxed opacity-80">
                Advanced controllers for single and double-station blow molding
                machines with precise parison control and rapid cycle tuning.
              </p>
            </Link>

            {/* Injection Molding HMIs - Mobile: 3rd, Desktop: 1st */}
            <Link
              href="/injection-molding"
              className="group relative rounded-xl p-6 pb-20 bg-[#d7b264] text-[#07172c] shadow-md order-3 md:order-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl no-underline"
            >
              <div className="absolute top-4 right-4 rounded-full p-3 bg-[#0d273f] text-white border border-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                <svg
                  className="transition-transform duration-300 group-hover:scale-200"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M7 17L17 7M17 7H9M17 7V15"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3">
                Injection Molding
                <br />
                Machine HMIs
              </h3>
              <p className="mt-1 text-sm leading-relaxed opacity-80">
                High-performance HMIs &amp; controllers designed for toggle and
                direct-locking injection molding machines up to 2000T.
              </p>
            </Link>

            {/* Retrofit Solutions - Mobile: 4th, Desktop: 3rd */}
            <Link
              href="/retrofit"
              className="group relative rounded-xl p-6 bg-[#8ed3e3] text-[#07172c] shadow-md order-4 md:order-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl no-underline"
            >
              <div className="absolute top-4 right-4 rounded-full p-3 bg-[#0d273f] text-white border border-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                <svg
                  className="transition-transform duration-300 group-hover:scale-200"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M7 17L17 7M17 7H9M17 7V15"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3">
                Retrofit Solutions
              </h3>
              <p className="mt-1 text-sm leading-relaxed opacity-80">
                Upgrade legacy machines with modern PLCs, intuitive HMIs, and
                production-ready automation without full system replacement.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreProducts;
