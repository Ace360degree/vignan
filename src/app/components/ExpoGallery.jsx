import Image from "next/image";
import Link from "next/link";

export default function ExpoGallery() {
  const images = [
    { src: "/images/expo1.png", alt: "Expo Booth 1" },
    { src: "/images/expo2.png", alt: "Expo Event 2" },
    { src: "/images/expo3.png", alt: "Expo Booth 3" },
    { src: "/images/expo4.png", alt: "Expo Booth 4" },
    { src: "/images/expo5.png", alt: "Expo Booth 5" },
  ];

  return (
    <section className="hidden md:block bg-[#071424] text-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl fade-in-up mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase text-yellow-400 tracking-widest mb-6">
            Expo Gallery
          </p>
          <h2 className="text-2xl md:text-4xl font-semibold mb-4">
            Showcasing Vignan at Industry Events
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            We actively participate in leading industry expos, displaying our<br />
            innovations and engaging with partners and clients globally.
          </p>
          <Link href="/events-main" className="theme-btn tracking-widest">
            View Expo Gallery
          </Link>
        </div>

        {/* Image Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Large Left Image - Spans full height */}
          <div className="lg:col-span-6 lg:row-span-2">
            <div className="relative h-[400px] lg:h-full overflow-hidden  ">
              <Image
                src={images[0].src}
                alt={images[0].alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Top Right - 2 images */}
          <div className="lg:col-span-3">
            <div className="relative h-[250px] lg:h-[280px] overflow-hidden  ">
              <Image
                src={images[1].src}
                alt={images[1].alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="relative h-[250px] lg:h-[280px] overflow-hidden  ">
              <Image
                src={images[2].src}
                alt={images[2].alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Bottom Right - 2 images */}
          <div className="lg:col-span-3">
            <div className="relative h-[180px] lg:h-[280px] overflow-hidden  ">
              <Image
                src={images[3].src}
                alt={images[3].alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="relative h-[180px] lg:h-[280px] overflow-hidden  ">
              <Image
                src={images[4].src}
                alt={images[4].alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}