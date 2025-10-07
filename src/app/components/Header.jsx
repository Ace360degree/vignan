"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi"; // for hamburger + close icons

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-[#021B3A] to-[#032C52] text-white shadow-md">
      <div className="max-w-[86rem] mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo.png" // replace with your actual logo path
            alt="Logo"
            width={80}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link
            href="/solutions"
            className="text-yellow-400 hover:text-yellow-300 transition"
          >
            Solutions
          </Link>
          <Link href="/products" className="hover:text-yellow-400 transition">
            Products
          </Link>
          <Link href="/industries" className="hover:text-yellow-400 transition">
            Industries We Serve
          </Link>
          <Link href="/blog" className="hover:text-yellow-400 transition">
            Blog
          </Link>
          <Link href="/contact" className="hover:text-yellow-400 transition">
            Contact Us
          </Link>
        </nav>

        {/* Desktop Button */}
        <Link
          href="/request-demo"
          className="text-white font-semibold text-sm px-6 py-2 rounded-full
             bg-[linear-gradient(90deg,#2974B3_0%,#68ADCE_63%,#97D0DA_82%,#FFB07B_100%)]
             shadow-md transition-all duration-200
             hover:opacity-90 hover:scale-105 active:scale-95"
        >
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
            <Link
              href="/solutions"
              className="text-yellow-400"
              onClick={() => setMenuOpen(false)}
            >
              Solutions
            </Link>
            <Link href="/products" onClick={() => setMenuOpen(false)}>
              Products
            </Link>
            <Link href="/industries" onClick={() => setMenuOpen(false)}>
              Industries We Serve
            </Link>
            <Link href="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              Contact Us
            </Link>
            <Link
              href="/request-demo"
              onClick={() => setMenuOpen(false)}
              className="bg-gradient-to-r from-blue-500 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition"
            >
              REQUEST A DEMO!
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
