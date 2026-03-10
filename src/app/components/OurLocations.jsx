import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe, FaHeadset, FaUserTie } from "react-icons/fa";

export default function OurLocations() {
  const offices = [
    {
      name: "Head Office — Mumbai",
      location: "Mumbai, India",
      address: "F-36, Marol Nand Dham Indl. Estate, Marol-Maroshi Road, Andheri (E), Mumbai - 400059",
      phone: ["+91 9820953762", "+91 022 40030193"],
      email: "info@vignanelectronics.com",
      mapLink: "https://www.google.com/maps?cid=6729018182797856801&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAEYASAB&hl=en&gl=IN&source=embed",
      featured: true
    },
    {
      name: "Chennai Office",
      location: "Chennai, India",
      phone: ["+91 9969615052", "+91 9841314874"]
    },
    {
      name: "Bangalore Office",
      location: "Bangalore, India",
      phone: ["+91 9845139573"]
    },
    {
      name: "Kerala Office",
      location: "Kerala, India",
      phone: ["+91 9820953762"]
    },
    {
      name: "Ahmedabad Office",
      location: "Ahmedabad, India",
      phone: ["+91 9820953762"]
    },
    {
      name: "Hyderabad Office",
      location: "Hyderabad, India",
      phone: ["+91 8332060883"]
    },
    {
      name: "Delhi Office",
      location: "Delhi, India",
      phone: ["+91 9811568301"]
    }
  ];

  const support = [
    {
      title: "Sales Enquiries",
      phone: "+91 9820953762",
      email: "sales@vignanelectronics.com",
      icon: <FaUserTie className="w-6 h-6" />
    },
    {
      title: "Technical Support",
      phone: "+91 022 40030193",
      email: "support@vignanelectronics.com",
      icon: <FaHeadset className="w-6 h-6" />
    },
    {
      title: "General Enquiries",
      phone: "+91 9820953762",
      email: "info@vignanelectronics.com",
      icon: <FaEnvelope className="w-6 h-6" />
    }
  ];

  return (
    <section id="locations" className="w-full bg-[#02101c] text-white py-24 font-outfit relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#8ed3e3]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
            OFFICES
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            Our <span className="text-[#8ed3e3]">Locations</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed uppercase tracking-wide">
            Our Teams Operate Across India To Support Machine Builders, OEMs, And Industrial Partners More Efficiently.
          </p>
        </div>

        {/* Office Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {offices.map((office, idx) => (
            <div
              key={idx}
              className="p-10 rounded-[2rem] bg-[#0a1a2a]/60 border-[3px] border-[#8ed3e3]/30 shadow-[0_0_40px_rgba(142,211,227,0.05)] hover:border-[#8ed3e3] hover:shadow-[0_0_30px_rgba(142,211,227,0.1)] transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-6 text-white">{office.name}</h3>

              <div className="space-y-4 text-gray-400 text-sm">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-[#8ed3e3] mt-1 shrink-0" />
                  <span className="font-medium">{office.location}</span>
                </div>

                {office.address && (
                  <div className="flex items-start gap-3">
                    <FaEnvelope className="text-[#8ed3e3] mt-1 shrink-0 opacity-0" /> {/* Spacer */}
                    <span className="leading-relaxed opacity-80">{office.address}</span>
                  </div>
                )}

                {office.phone.map((p, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <FaPhoneAlt className="text-[#8ed3e3] shrink-0 transform scale-x-[-1]" />
                    <span className="font-medium">{p}</span>
                  </div>
                ))}

                {office.email && (
                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-[#8ed3e3] shrink-0" />
                    <span className="font-medium">{office.email}</span>
                  </div>
                )}

                {office.mapLink && (
                  <div className="pt-2">
                    <a href={office.mapLink} target="_blank" rel="noopener noreferrer" className="text-[#8ed3e3] text-xs font-bold underline underline-offset-4 hover:text-white transition-colors uppercase tracking-widest">
                      Open map ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Section - Full Width */}
      <div className="w-full h-[500px] border-y border-[#1e293b] my-24 shadow-2xl relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7539.798270189808!2d72.88536342213705!3d19.112080355134566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8147b37aee9%3A0x5d624662a8cf9021!2sVignan%20Electronics%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1768552135826!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-6 md:px-12">
        {/* Support Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Email & Phone Support</h2>
          <p className="text-gray-400 font-medium text-sm tracking-wide">
            Need Immediate Assistance? We're Just A Call Or Email Away
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {support.map((item, idx) => (
            <div key={idx} className="bg-[#0a1a2a]/40 backdrop-blur-md border border-[#1e293b] rounded-[2.5rem] p-10 text-center group hover:border-[#8ed3e3]/30 transition-all duration-300">
              <div className="w-14 h-14 bg-[#1e293b] rounded-2xl flex items-center justify-center mx-auto mb-8 border border-[#1e293b] text-[#8ed3e3] group-hover:bg-[#8ed3e3]/10 group-hover:border-[#8ed3e3]/20 transition-all duration-300">
                {item.icon}
              </div>
              <h4 className="text-lg font-bold mb-6">{item.title}</h4>
              <div className="space-y-2 text-gray-400 text-sm font-medium">
                <p className="group-hover:text-white transition-colors">{item.phone}</p>
                <p className="group-hover:text-[#8ed3e3] transition-colors">{item.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
