"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "/images/homepage/Carousel/Secure Center.jpg",
    title: "Assessments in Secure Centers",
    description:
      "SkillKwiz conducts assessments in secure, content-aware environments with multi-layer biometric verification.",
  },
  {
    image: "/images/homepage/Carousel/Skill Library.jpg",
    title: "Comprehensive Skill Library",
    description:
      "Access our extensive library of technical, professional, and soft skill assessments for thorough candidate evaluation.",
  },
  {
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    title: "Authenticated Talent Evaluation",
    description:
      "Get instant access to verified reports and eliminate the need for lengthy preliminary technical interviews.",
  },
  {
    image: "/images/homepage/Carousel/Drivers License.jpg",
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section className="w-full bg-white pt-16 md:pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative bg-white rounded-2xl shadow-lg border border-gray-100 px-6 sm:px-12 md:px-16 py-8 sm:py-10">
          {/* Previous Arrow */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#00418d] hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#00418d] hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Slide Image */}
              <div className="relative w-full max-w-3xl h-[220px] sm:h-[300px] md:h-[360px] mx-auto">
                <Image
                  src={slides[current].image}
                  alt={slides[current].title}
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              {/* Centered Heading & Description */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#00418d] text-center mt-6 mb-2">
                {slides[current].title}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 text-center max-w-xl mx-auto mb-6">
                {slides[current].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Indicators */}
          <div className="flex justify-center items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-8 bg-[#f73d5c]"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
