import React from "react";
import Image from "next/image";
import Link from "next/link";

const Philosophy = () => {
  return (
    <section className="bg-[#02101c] text-white py-24 px-6 md:px-12">
      <div className="max-w-6xl fade-in-up mx-auto flex flex-col md:flex-row items-center gap-24">
        {/* 🖼️ Left Image */}
        <div className="relative w-full md:w-1/2 flex justify-center">
          <div className="relative w-full rounded-xl border border-[#1e5b8c] p-2">
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/images/philosophy.png" // Replace with your actual image path
                alt="Precision Engineering"
                width={900}
                height={600}
                className="w-full rounded-lg object-cover transition-all duration-500 hover:brightness-125 hover:scale-[1.02] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 📝 Right Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <p className="text-[#F7C948] uppercase text-xs font-semibold mb-4 tracking-widest">
            Philosophy We Believe
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-snug">
            <span className="text-white">
              “Engineering precision is<br /> not just our goal, it’s our<br />
              responsibility.”
            </span>
          </h2>

          <p className="text-gray-300 mb-8 leading-relaxed">
            For over three decades, Vignan Electronics has championed engineering excellence.
            We believe great automation is built on accuracy, consistency, and deep domain experience.

            Each solution we create is designed to reduce downtime, deliver long-term consistency, and support<br /> sustainable manufacturing.
          </p>

          <Link href="/about" className="theme-btn uppercase tracking-wider text-xs inline-block">
            See Our Approach
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
