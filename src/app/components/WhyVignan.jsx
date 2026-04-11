import Image from "next/image";

export default function WhyVignan() {
  const features = [
    {
      icon: "/images/whyvignan/1.png",
      title: "35+ Years Expertise",
    },
    {
      icon: "/images/whyvignan/2.png",
      title: "No Forced Upgrades",
    },
    {
      icon: "/images/whyvignan/3.png",
      title: "Euromap67 \n Compatible Systems",
    },
    {
      icon: "/images/whyvignan/4.png",
      title: "High-Speed \n Performance Control",
    },
    {
      icon: "/images/whyvignan/5.png",
      title: "Rugged & Easy Controls",
    },
    {
      icon: "/images/whyvignan/6.png",
      title: "15+ Years \n Service & Reliability",
    },
    {
      icon: "/images/whyvignan/7.png",
      title: "Fast Service Support",
    },
    {
      icon: "/images/whyvignan/8.png",
      title: "Remote reprogramming via \n USB & WiFi capability",
    },
    {
      icon: "/images/whyvignan/9.png",
      title: "Made in India \n Engineering",
    },
  ];

  return (
    <section id="why-vignan" className="relative bg-[#071424] text-white py-20 overflow-hidden">
      {/* Center gradient background (image) */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-[1000px] pointer-events-none">
        <Image
          src="/images/gradient-center.png"
          alt="Gradient Glow"
          width={1000}
          height={600}
          className="mx-auto"
        />
      </div>

      <div className="relative fade-in-up max-w-6xl mx-auto text-center px-6 md:px-12">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-semibold mb-6">Why Vignan?</h2>
        <p className="text-gray-300 mb-12">
          Here's why Vignan delivers more than just solutions.
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-x-0 md:gap-y-20 relative">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center px-6 relative"
            >
              {/* Icon */}
              <div className="w-16 h-16 mb-4 relative">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Text */}
              <p className="text-sm md:text-base text-gray-200 whitespace-pre-line leading-relaxed">
                {feature.title}
              </p>

              {/* Vertical divider (except last in each row) */}
              {(index + 1) % 3 !== 0 && (
                <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 h-32 w-px bg-white/50"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
