"use client"; // Make sure this is a client-side component
import { usePathname } from "next/navigation"; // Use for server-side navigation
import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const pathname = usePathname(); // This works for server-side rendering and path access

  const getCtaText = () => {
    switch (pathname) {
      case "/Solutions":
        return "Have a topic you'd like us to cover or need specific guidance?";
      case "/Products":
        return "Looking for the right HMI for your machine? Our team is here to guide you.";
      case "/Contact":
        return "Prefer a direct conversation? Call us now to discuss your requirements.";
      case "/IndustriesWeServe":
        return "Interested in learning how Vignan can enhance your industry operations with precision automation?";
      case "/":
        return "Looking for the right HMI for your machine? Our team is here to guide you.";
      default:
        return "Looking for the right HMI for your machine? Our team is here to guide you.";
    }
  };

  return (
    <footer className="font-outfit text-gray-300 pt-12 pb-6" style={{ background: 'linear-gradient(to bottom, #021b3a, #02101c)' }}>
      <div className="max-w-[85rem] fade-in-up mx-auto px-6 md:px-12">
        {/* === Top CTA Section === */}
        <section className="relative w-full overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/Background.png"
              alt="Team working background"
              fill
              priority
              className="object-cover opacity-40"
            />
          </div>

          {/* Overlay Content */}
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-12 py-16 flex justify-center md:justify-start">
            <div className="bg-[#032C52] bg-opacity-90 p-6 sm:p-8 md:p-10 rounded-xl shadow-lg w-full max-w-xl text-center md:text-left">
              <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-3">
                Connect With Us
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                {getCtaText()}
              </p>

              <Link
                href="/Contact"
                className="theme-btn w-full sm:w-auto text-sm sm:text-base px-6 py-3 sm:px-8 sm:py-4 text-center block sm:inline-block whitespace-normal break-words"
              >
                REQUEST PRODUCT CONSULTATION!
              </Link>
            </div>
          </div>
        </section>

        {/* === Main Footer Grid === */}
        <div className="grid md:grid-cols-4 gap-8 border-t border-gray-700 pt-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-3">
              <Image
                src="/images/new-logo.png"
                alt="Vignan Logo"
                width={272}
                height={90}
              />
            </div>
            <p className="text-sm mb-4">
              Precision motion control solutions trusted by machine builders and
              OEMs globally.
            </p>
            <div className="flex space-x-2 text-lg">
              <Link href="https://www.linkedin.com/in/brij-lavu/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/linkedin.png"
                  alt="LinkedIn"
                  className="w-8 h-8 cursor-pointer transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110"
                />
              </Link>
              <Link href="https://www.instagram.com/vignan.026/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/instagram.png"
                  alt="Instagram"
                  className="w-8 h-8 cursor-pointer transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110"
                />
              </Link>
              <Link href="https://www.facebook.com/profile.php?id=61568850713498" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/facebook.png"
                  alt="Facebook"
                  className="w-8 h-8 cursor-pointer transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110"
                />
              </Link>
              <Link href="https://www.youtube.com/@Vignan26" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/youtube.png"
                  alt="YouTube"
                  className="w-8 h-8 cursor-pointer transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] hover:scale-110"
                />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#8ED3E3] text-lg font-medium mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-yellow-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/product-main" className="hover:text-yellow-400">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/Solutions" className="hover:text-yellow-400">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-yellow-400">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/blogs-main" className="hover:text-yellow-400">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-yellow-400">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/Contact" className="hover:text-yellow-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[#8ED3E3] text-lg font-medium mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/Support/downloads" className="hover:text-yellow-400">
                  Download Brochure
                </Link>
              </li>
              <li>
                <Link href="/Support/downloads" className="hover:text-yellow-400">
                  Product Manuals
                </Link>
              </li>
              <li>
                <Link href="/Support/downloads" className="hover:text-yellow-400">
                  Firmware Updates
                </Link>
              </li>
              <li>
                <Link href="/Contact" className="hover:text-yellow-400">
                  Request Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#8ED3E3] text-lg font-medium">Reach Us</h4>
            <div className="flex gap-3">
              <MapPin className="text-[#D7B264] shrink-0" size={20} />
              <p className="text-sm leading-relaxed">
                F-36, Marol Nand Dham Ind. Estate, Marol-Maroshi Road, Marol, Andheri(E), Mumbai-400059, Maharashtra, India.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-[#D7B264] shrink-0" size={20} />
              <Link href="mailto:info@vignanelectronics.com" className="text-sm hover:text-yellow-400">
                info@vignanelectronics.com
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-[#D7B264] shrink-0" size={20} />
              <Link href="tel:+9102240030193" className="text-sm underline hover:text-yellow-400">
                +91 022 40030193
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-[#D7B264] shrink-0" size={20} />
              <Link href="https://maps.app.goo.gl/xe836sXvbkHpeySE9" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-yellow-400 font-medium text-[#8ED3E3] transition-colors">
                View on Google Maps
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* === Branches Section & Bottom Footer (Aligned with Main Content) === */}
      <div className="max-w-[85rem] mx-auto px-6 md:px-12">
        <div className="mt-8 border-t hidden border-gray-700 pt-6 text-center">
          <h4 className="text-yellow-400 hidden font-medium mb-4 uppercase tracking-wide">
            Our Branches
          </h4>

          <div className="text-xs hidden md:text-sm text-gray-300 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 leading-relaxed">
            <span>
              <span className="text-[#D7B264] font-medium">Mumbai:</span> +91
              9820053792 / 022 40030193
            </span>
            <span className="text-gray-500">|</span>
            <span>
              <span className="text-[#D7B264] font-medium">Ahmedabad:</span> +91
              9824048676
            </span>
            <span className="text-gray-500">|</span>
            <span>
              <span className="text-[#D7B264] font-medium">Chennai:</span> +91
              9566155552 / +91 9841314874
            </span>
            <span className="text-gray-500">|</span>
            <span>
              <span className="text-[#D7B264] font-medium">Hyderabad:</span> +91
              8332028893
            </span>
            <span className="text-gray-500">|</span>
            <span>
              <span className="text-[#D7B264] font-medium">Bangalore:</span> +91
              9845819573
            </span>
            <span className="text-gray-500">|</span>
            <span>
              <span className="text-[#D7B264] font-medium">Delhi:</span> +91
              9811658301
            </span>
            <span className="text-gray-500">|</span>
            <span>
              <span className="text-[#D7B264] font-medium">Kerala:</span> +91
              9846790346
            </span>
          </div>
        </div>

        {/* === Bottom Footer === */}
        <div className="mt-8 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center text-xs gap-2 text-[#8ED3E3]">
          <p>© {new Date().getFullYear()} Vignan Electronics Pvt. Ltd. All rights reserved.</p>
          <div className="md:text-right">
            <Link
              href="https://ace360degree.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400 transition-colors"
            >
              Managed by <span className="text-[#D7B264] font-medium">Ace 360°</span> – Web Design, Development & SEO Agency in India
            </Link>
          </div>
          <div className="space-x-4 hidden">
            <Link href="#" className="hover:text-yellow-400 transition-colors">
              Terms of Use
            </Link>
            <Link href="#" className="hover:text-yellow-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-yellow-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
