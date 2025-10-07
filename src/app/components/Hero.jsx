"use client";
import Image from "next/image";
import Link from "next/link";

export default function Hero({
  title = "Precision in",
  highlight = "Motion",
  subtitle = "Servo & Hydraulic Automation for Machine Builders & OEMs.",
  mainImage = "/images/SG101.png",
  secondaryImage = "/images/mini-hmi.png",
}) {
  return (
    <section className="relative bg-[#0b1220] text-white overflow-hidden">
      {/* Decorative BG: machine on the right */}
      <Image
        src="/images/machine-outline.png"
        alt=""
        width={950}
        height={700}
        priority
        className="pointer-events-none select-none absolute right-[-60px] bottom-[-30px] opacity-80 -z-10 max-w-none"
      />

      {/* Decorative BG: dotted path running across the bottom */}
      {/* IMPORTANT: don't use `fill` here */}
      <Image
        src="/images/group-104.png"
        alt=""
        width={1600}
        height={260}
        className="pointer-events-none select-none absolute left-[-120px] right-0 bottom-[84px] -z-10 opacity-90 max-w-none"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8 py-24 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-12">
          {/* LEFT: text */}
          <div className="md:col-span-6">
            <div className="mb-4">
              <span className="inline-flex rounded-full border border-[#e6c372]/60 px-4 py-1 text-[11px] tracking-[0.22em] text-[#e6c372]">
                IMAGINE. INSPIRE. AUTOMATE.
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1]">
              {title}{" "}
              <span className="relative inline-block align-baseline">
                <span className="absolute inset-0 translate-y-[8%] -z-10 rounded-md bg-[#e6c372]" />
                <span className="px-1 text-[#0b1220]">{highlight}</span>
              </span>{" "}
              <span>Control.</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-xl">
              {subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="px-6 py-2 rounded-md bg-[#e6c372] text-black font-semibold hover:brightness-110 transition"
              >
                Explore Products
              </Link>
              <Link
                href="/about"
                className="px-6 py-2 rounded-md border border-gray-500 hover:bg-white/5 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* RIGHT: controller stack */}
          <div className="md:col-span-6 relative flex justify-center md:justify-end">
            <Image
              src={mainImage}
              alt="SG101 Controller"
              width={360}
              height={520}
              priority
              className="drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            />
            <Image
              src={secondaryImage}
              alt="Touchscreen HMI"
              width={150}
              height={110}
              className="absolute bottom-[-18px] right-[10%] md:right-[-10px] drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
