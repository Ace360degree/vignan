import { Mail, MapPin, Phone } from "lucide-react";

export default function OurLocations() {
  return (
    <section className="w-full bg-[#021B3A] text-white py-16 px-6 md:px-12">
      <div className="max-w-[1350px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold mb-2">
            Our Locations
          </h2>
          <p className="text-gray-300 text-sm md:text-base">
            Visit or connect with us at our Office:
          </p>
        </div>

        {/* === Content Wrapper === */}
        <div className="bg-[#011A33] rounded-xl shadow-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-stretch justify-between gap-10 md:gap-12">
          
          {/* Left Info Section (30%) */}
          <div className="w-full md:w-1/3 text-gray-300 space-y-5 border-l-2 border-[#D7B264] pl-6 flex flex-col justify-center">
            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="text-[#D7B264] w-5 h-5 mt-1 shrink-0" />
              <p className="text-sm md:text-base leading-relaxed">
                <strong className="text-white">Address:</strong> F-36, Marol Nand Dham Indl. Estate,
                Marol-Maroshi Road, Marol, Andheri(E), Mumbai - 400059, Maharashtra, India.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <Mail className="text-[#D7B264] w-5 h-5 mt-1 shrink-0" />
              <a
                href="mailto:vignan@vignanelectronics.com"
                className="text-sm md:text-base hover:text-[#D7B264] transition-colors"
              >
                vignan@vignanelectronics.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <Phone className="text-[#D7B264] w-5 h-5 mt-1 shrink-0" />
              <p className="text-sm md:text-base">+91 9820953762 / 022 40030193</p>
            </div>
          </div>

          {/* Right Map Section (70%) */}
          <div className="w-full md:w-2/3 h-[280px] md:h-[360px] overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.862008240789!2d72.86829287507624!3d19.0681559870861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8510a27ac8d%3A0x4b3127b340f495c1!2sMarol%20Nand%20Dham%20Ind%20Estate!5e0!3m2!1sen!2sin!4v1696876777880!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
