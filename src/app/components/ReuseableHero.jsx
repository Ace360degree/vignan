import Link from "next/link";

export default function ReuseableHero({image,title,description,buttonText}) {
  return (
    <section className="relative w-screen h-auto md:h-screen flex flex-col md:flex-row bg-[#021B3A] overflow-hidden">
      {/* === Left Content Section === */}
      <div className="w-full md:w-1/2 h-[60vh] md:h-full flex items-center justify-center md:justify-start px-6 md:pl-[15%] md:pr-8 bg-[#021B3A]">
        <div className="max-w-md mb-30 text-center md:text-left">
          {/* Tagline */}
          <div className="inline-block border border-[#D7B264] text-white px-4 py-3 rounded-full text-xs uppercase tracking-widest mb-4">
            Imagine. Inspire. Automate.
          </div>

          {/* Heading */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
            {title}
          </h1>

          {/* Paragraph */}
          <p className="text-gray-300 mb-8 text-sm sm:text-base leading-relaxed">
           {description}
          </p>

          {/* CTA Button */}
          <Link href="#contact-form" className="theme-btn tracking-widest">
            {buttonText}
          </Link>
        </div>
      </div>

      {/* === Right Background Image Section === */}
      <div
        className="w-full md:w-1/2 h-[40vh] md:h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/${image}')`,
        }}
      ></div>
    </section>
  );
}
