import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#021B3A] text-gray-300 pt-12 pb-6 px-6 md:px-12">
      <div className="max-w-[85rem] mx-auto">
        {/* === Top CTA Section === */}
        <section className="relative w-full bg-[#021B3A]">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/background.png" // <-- replace with your background image path
              alt="Team working background"
              fill
              priority
              className="object-cover opacity-40"
            />
          </div>

          {/* Overlay Content */}
          <div className="relative max-w-6xl mx-auto px-6 md:px-12 py-16 flex justify-center md:justify-start">
            <div className="bg-[#032C52] bg-opacity-90 p-8 md:p-10 rounded-xl shadow-lg max-w-xl">
              <h2 className="text-white text-3xl font-semibold mb-3">
                Connect With Us
              </h2>
              <p className="text-gray-300 text-sm md:text-base mb-6">
                Looking for the right HMI for your machine? Our team is here to
                guide you.
              </p>

              <Link
                href="/contact"
                className="inline-block text-white font-semibold text-xs md:text-sm px-6 py-2 rounded-full
              bg-[linear-gradient(90deg,#2974B3_0%,#68ADCE_63%,#97D0DA_82%,#FFB07B_100%)]
              shadow-md transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95"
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
                src="/logo.png"
                alt="Vignan Logo"
                width={120}
                height={40}
              />
            </div>
            <p className="text-sm mb-4">
              Precision motion control solutions trusted by machine builders and
              OEMs globally.
            </p>
            <div className="flex space-x-4 text-lg">
              <Link href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </Link>
              <Link href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </Link>
              <Link href="#" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </Link>
              <Link href="#" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-yellow-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-yellow-400">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-yellow-400">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-yellow-400">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-yellow-400">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-yellow-400">
                  Download Brochure
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-400">
                  Product Manuals
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-400">
                  Firmware Updates
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-yellow-400">
                  Request Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact & Support</h4>
            <p className="text-sm mb-3">
              F-26, Marol Nand Dham Ind. Estate, Marol-Maroshi Road, Andheri(E),
              Mumbai - 400059, Maharashtra, India.
            </p>
            <p className="text-sm">
              📧{" "}
              <Link
                href="mailto:vignan@vignanelectronics.com"
                className="hover:text-yellow-400"
              >
                vignan@vignanelectronics.com
              </Link>
            </p>
          </div>
        </div>

        {/* === Map Section === */}
        <div className="mt-12">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.862008240789!2d72.86829287507624!3d19.0681559870861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8510a27ac8d%3A0x4b3127b340f495c1!2sMarol%20Nand%20Dham%20Ind%20Estate!5e0!3m2!1sen!2sin!4v1696876777880!5m2!1sen!2sin"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>

        {/* === Branches === */}
        <div className="mt-8 border-t border-gray-700 pt-6 text-center">
          <h4 className="text-yellow-400 font-medium mb-2">Our Branches</h4>
          <div className="text-xs md:text-sm space-y-1">
            <p>Mumbai: +91 9820053792 / 022 40030193</p>
            <p>Ahmedabad: +91 9824048676</p>
            <p>Chennai: +91 9566155552 / +91 9841314874</p>
            <p>Hyderabad: +91 8332028893</p>
            <p>Bangalore: +91 9845819573</p>
            <p>Delhi: +91 9811658301</p>
            <p>Kerala: +91 9846790346</p>
          </div>
        </div>

        {/* === Bottom Footer === */}
        <div className="mt-8 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2">
          <p>© 2025 Vignan Electronics Pvt. Ltd. All rights reserved.</p>
          <div className="space-x-4">
            <Link href="#" className="hover:text-yellow-400">
              Terms of use
            </Link>
            <Link href="#" className="hover:text-yellow-400">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-yellow-400">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
