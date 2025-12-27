export default function CompanyOverview() {
  return (
    <section className="w-full bg-black text-white py-16 px-6 md:px-10 lg:px-12">
      <div className="max-w-[1300px] mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6">
          Company <span className="text-[#D7B264]">Overview</span>
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-4xl mx-auto">
          At Vignan Electronics, we specialize in providing reliable, cost-effective motion control 
          solutions to industries where<br/> precision, consistency, and operational efficiency are critical. 
          Our expertise helps machine builders and OEMs enhance<br/> productivity while ensuring ease of 
          operation and long-term reliability.
        </p>
      </div>
    </section>
  );
}
