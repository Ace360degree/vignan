// Ther are two versions of the header desktop & mobile so make changes in both of them
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const pathname = usePathname(); // ✅ Detect current route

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
            src="/logo.png"
            alt="Logo"
            width={80}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium">
          {[
            { href: "/Solutions", label: "Solutions" },
            { href: "/product-main", label: "Products" },
            { href: "/Application", label: "Application" },
            { href: "/IndustriesWeServe", label: "Industries We Serve" },
            { href: "/Support", label: "Support & Resources" },
            { href: "/blogs-main", label: "Blogs & Insights" },
            { href: "/Contact", label: "Contact Us" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition whitespace-nowrap ${isActive(link.href)
                ? "text-yellow-400 pb-1"
                : "hover:text-yellow-400"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Button */}
        <Link href="/Contact" className="theme-btn text-xs px-4">
          REQUEST A DEMO!
        </Link>

        {/* Mobile Hamburger Icon */}
        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#021B3A] border-t border-gray-700">
          <nav className="flex flex-col items-center space-y-4 py-4 text-sm font-medium">
            {[
              { href: "/Solutions", label: "Solutions" },
              { href: "/product-main", label: "Products" },
              { href: "/Application", label: "Application" },
              { href: "/IndustriesWeServe", label: "Industries We Serve" },
              { href: "/Support", label: "Support & Resources" },
              { href: "/blogs-main", label: "Blogs & Insights" },
              { href: "/Contact", label: "Contact Us" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`transition ${isActive(link.href)
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-400"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/Contact"
              onClick={() => setMenuOpen(false)}
              className="theme-btn"
            >
              REQUEST A DEMO!
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
