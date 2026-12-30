"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <nav className="flex flex-col w-full max-w-7xl mx-auto text-gray-800">
        <div className="flex items-center justify-between px-4 sm:px-6 py-2">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="md:hidden relative group py-1 pl-0 pr-2 transition-all"
          >
            <Image
              src="/images/newlogo.svg"
              alt="SkillKwiz Logo"
              width={180}
              height={50}
              priority
              className="w-auto h-10 object-contain"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-800 focus:outline-none z-20"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-between md:w-full">
            <Link
              href="/"
              className="relative group py-1 pl-0 pr-4 transition-all"
            >
              <Image
                src="/images/newlogo.svg"
                alt="SkillKwiz Logo"
                width={180}
                height={50}
                priority
                className="w-auto h-11 object-contain"
              />
            </Link>

            <div className="flex items-center gap-6 lg:gap-8">
              <Link
                href="/"
                className={`relative group py-3 text-sm lg:text-base transition-all ${
                  pathname === "/"
                    ? "text-[#f73e5d] font-semibold"
                    : "text-gray-700 hover:text-[#00418d]"
                }`}
              >
                <span>Home</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#f73e5d] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/about"
                className={`relative group py-3 text-sm lg:text-base transition-all ${
                  pathname === "/about"
                    ? "text-[#f73e5d] font-semibold"
                    : "text-gray-700 hover:text-[#00418d]"
                }`}
              >
                <span>About Us</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#f73e5d] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/services"
                className={`relative group py-3 text-sm lg:text-base transition-all ${
                  pathname === "/services"
                    ? "text-[#f73e5d] font-semibold"
                    : "text-gray-700 hover:text-[#00418d]"
                }`}
              >
                <span>Services</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#f73e5d] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/blog"
                className={`relative group py-3 text-sm lg:text-base transition-all ${
                  pathname === "/blog"
                    ? "text-[#f73e5d] font-semibold"
                    : "text-gray-700 hover:text-[#00418d]"
                }`}
              >
                <span>Blog</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#f73e5d] transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-white border-t border-gray-100 shadow-lg">
            <Link
              href="/"
              className={`py-3 text-lg w-full text-center ${
                pathname === "/" ? "text-[#f73e5d] font-semibold" : "text-gray-700"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`py-3 text-lg w-full text-center ${
                pathname === "/about" ? "text-[#f73e5d] font-semibold" : "text-gray-700"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className={`py-3 text-lg w-full text-center ${
                pathname === "/services" ? "text-[#f73e5d] font-semibold" : "text-gray-700"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/blog"
              className={`py-3 text-lg w-full text-center ${
                pathname === "/blog" ? "text-[#f73e5d] font-semibold" : "text-gray-700"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
