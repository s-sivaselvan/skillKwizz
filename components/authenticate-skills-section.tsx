"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 md:py-24 bg-white overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8">
          {/* Left side stacked images */}
          <div className="relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-none md:w-1/3 h-[360px] sm:h-[420px] md:h-[440px] lg:h-[480px] mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -14 }}
              whileInView={{ opacity: 1, x: 0, rotate: -10 }}
              whileHover={{ rotate: -4, scale: 1.03, zIndex: 30 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute top-2 left-2 w-[78%] h-[78%] z-10 cursor-pointer"
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -8 }}
              whileInView={{ opacity: 1, y: 0, rotate: -4 }}
              whileHover={{ rotate: 0, scale: 1.03, zIndex: 30 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="absolute bottom-2 left-[14%] w-[78%] h-[78%] z-0 cursor-pointer"
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl"
              />
            </motion.div>
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="w-full md:w-1/3 text-center px-2 sm:px-4 z-20 max-w-md mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side stacked images */}
          <div className="relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-none md:w-1/3 h-[360px] sm:h-[420px] md:h-[440px] lg:h-[480px] mx-auto">
            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 12 }}
              whileInView={{ opacity: 1, x: 0, rotate: 8 }}
              whileHover={{ rotate: 3, scale: 1.03, zIndex: 30 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute top-2 right-2 w-[78%] h-[78%] z-10 cursor-pointer"
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 8 }}
              whileInView={{ opacity: 1, y: 0, rotate: 4 }}
              whileHover={{ rotate: 0, scale: 1.03, zIndex: 30 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="absolute bottom-2 right-[14%] w-[78%] h-[78%] z-0 cursor-pointer"
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
