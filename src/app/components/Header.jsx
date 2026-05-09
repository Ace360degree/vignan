// Ther are two versions of the header desktop & mobile so make changes in both of them
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import DemoFormModal from "./DemoFormModal";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const pathname = usePathname(); // ✅ Detect current route

  const [productsOpen, setProductsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSupportOpen, setMobileSupportOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const productLinks = [
    { href: "/injection-molding", label: "Injection Molding" },
    { href: "/blow-molding", label: "Blow Molding" },
    { href: "/retrofit", label: "Retrofit Solutions" },
    { href: "/electronic-driver-cards", label: "Electronic Drivers" },
    { href: "/other-solutions", label: "Other Automation Solutions" },
  ];

  const supportLinks = [
    { href: "/Support/downloads", label: "Download Center" },
    { href: "/Support/tutorials", label: "Video Tutorials" },
    { href: "/Support/service-centers", label: "Service Centers" },
  ];

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Utility to check active link
  const isActive = (path) => pathname === path;

  return (
    <header
      className={`fixed font-outfit top-0 left-0 w-full z-50 transition-transform duration-500 bg-gradient-to-r from-[#021B3A] to-[#032C52] text-white shadow-md ${scrolling ? "translate-y-0 animate-fade-down" : "translate-y-0"
        }`}
    >
      <div className="max-w-[86rem] mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={80}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/Solutions"
            className={`transition whitespace-nowrap ${isActive("/Solutions") ? "text-yellow-400 pb-1" : "hover:text-yellow-400"}`}
          >
            Solutions
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link
              href="/product-main"
              className={`flex items-center gap-1 transition whitespace-nowrap py-2 ${isActive("/product-main") || productLinks.some(link => isActive(link.href)) ? "text-yellow-400" : "hover:text-yellow-400"}`}
            >
              Products
              <svg className={`w-4 h-4 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </Link>
            <div className={`absolute top-full left-0 w-64 bg-[#032C52] border border-white/10 rounded-xl shadow-2xl py-3 transition-all duration-300 backdrop-blur-xl ${productsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}>
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setProductsOpen(false)}
                  className={`block px-5 py-2.5 rounded-lg transition-colors ${isActive(link.href) ? "bg-white/10 text-yellow-400" : "hover:bg-white/5 hover:text-yellow-400"}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/applications"
            className={`transition whitespace-nowrap ${isActive("/applications") ? "text-yellow-400 pb-1" : "hover:text-yellow-400"}`}
          >
            Application
          </Link>

          <Link
            href="/industries"
            className={`transition whitespace-nowrap ${isActive("/industries") ? "text-yellow-400 pb-1" : "hover:text-yellow-400"}`}
          >
            Industries We Serve
          </Link>

          {/* Support Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setSupportOpen(true)}
            onMouseLeave={() => setSupportOpen(false)}
          >
            <Link
              href="/Support"
              className={`flex items-center gap-1 transition whitespace-nowrap py-2 ${isActive("/Support") || supportLinks.some(link => isActive(link.href)) ? "text-yellow-400" : "hover:text-yellow-400"}`}
            >
              Support & Resources
              <svg className={`w-4 h-4 transition-transform duration-300 ${supportOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </Link>
            <div className={`absolute top-full left-0 w-64 bg-[#032C52] border border-white/10 rounded-xl shadow-2xl py-3 transition-all duration-300 backdrop-blur-xl ${supportOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}>
              {supportLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSupportOpen(false)}
                  className={`block px-5 py-2.5 transition-colors ${isActive(link.href) ? "bg-white/10 text-yellow-400" : "hover:bg-white/5 hover:text-yellow-400"}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/blogs-main"
            className={`transition whitespace-nowrap ${isActive("/blogs-main") ? "text-yellow-400 pb-1" : "hover:text-yellow-400"}`}
          >
            Blogs & Insights
          </Link>

          <Link
            href="/Contact"
            className={`transition whitespace-nowrap ${isActive("/Contact") ? "text-yellow-400 pb-1" : "hover:text-yellow-400"}`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Desktop Button & Mobile Hamburger Icon Wrapper */}
        <div className="flex items-center space-x-4 ml-auto lg:ml-0">
          <div className="relative">
            <button
              onClick={() => setIsDemoModalOpen(!isDemoModalOpen)}
              className="theme-btn text-xs px-4 cursor-pointer"
            >
              REQUEST A DEMO!
            </button>
            <DemoFormModal
              isOpen={isDemoModalOpen}
              onClose={() => setIsDemoModalOpen(false)}
            />
          </div>

          <button
            className="lg:hidden text-white text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#021B3A] border-t border-gray-700 max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col space-y-2 py-4 px-6 text-sm font-medium">
            <Link
              href="/Solutions"
              onClick={() => setMenuOpen(false)}
              className={`py-2 transition ${isActive("/Solutions") ? "text-yellow-400 font-semibold" : "text-white hover:text-yellow-400"}`}
            >
              Solutions
            </Link>

            {/* Mobile Products */}
            <div>
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className={`flex items-center justify-between w-full py-2 ${isActive("/product-main") || productLinks.some(link => isActive(link.href)) ? "text-yellow-400" : "text-white hover:text-yellow-400"}`}
              >
                Products
                <svg className={`w-4 h-4 transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {mobileProductsOpen && (
                <div className="pl-4 flex flex-col space-y-2 mt-2 border-l border-white/10">
                  {productLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`py-1.5 transition ${isActive(link.href) ? "text-yellow-400" : "text-gray-300 hover:text-white"}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/applications"
              onClick={() => setMenuOpen(false)}
              className={`py-2 transition ${isActive("/applications") ? "text-yellow-400 font-semibold" : "text-white hover:text-yellow-400"}`}
            >
              Application
            </Link>

            <Link
              href="/industries"
              onClick={() => setMenuOpen(false)}
              className={`py-2 transition ${isActive("/industries") ? "text-yellow-400 font-semibold" : "text-white hover:text-yellow-400"}`}
            >
              Industries We Serve
            </Link>

            {/* Mobile Support */}
            <div>
              <button
                onClick={() => setMobileSupportOpen(!mobileSupportOpen)}
                className={`flex items-center justify-between w-full py-2 ${isActive("/Support") || supportLinks.some(link => isActive(link.href)) ? "text-yellow-400" : "text-white hover:text-yellow-400"}`}
              >
                Support & Resources
                <svg className={`w-4 h-4 transition-transform ${mobileSupportOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {mobileSupportOpen && (
                <div className="pl-4 flex flex-col space-y-2 mt-2 border-l border-white/10">
                  {supportLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`py-1.5 transition ${isActive(link.href) ? "text-yellow-400" : "text-gray-300 hover:text-white"}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blogs-main"
              onClick={() => setMenuOpen(false)}
              className={`py-2 transition ${isActive("/blogs-main") ? "text-yellow-400 font-semibold" : "text-white hover:text-yellow-400"}`}
            >
              Blogs & Insights
            </Link>

            <Link
              href="/Contact"
              onClick={() => setMenuOpen(false)}
              className={`py-2 transition ${isActive("/Contact") ? "text-yellow-400 font-semibold" : "text-white hover:text-yellow-400"}`}
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
