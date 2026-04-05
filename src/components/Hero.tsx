"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Import your local image
import heroBg from "../assets/images/herobg.jpg";

export default function Hero() {
  // Animation settings for reuse
  const scrollAnimation = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.2 },
    transition: { duration: 0.6 }
  };

  return (
    <section id="home" className="h-screen pt-20 relative flex items-center justify-center text-center overflow-hidden">
      
      {/* Background - Using your imported herobg.jpg */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg}
          alt="Consulting Background"
          fill
          priority
          className="object-cover"
          placeholder="blur" // Optional: adds a blurred version while loading
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6 text-white flex flex-col items-center">
        
        {/* Heading */}
        <motion.h1
          {...scrollAnimation}
          transition={{ ...scrollAnimation.transition, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          Empowering Growth Through Strategic Consulting
        </motion.h1>

        {/* Paragraph with slight delay */}
        <motion.p
          {...scrollAnimation}
          transition={{ ...scrollAnimation.transition, delay: 0.2 }}
          className="mt-4 text-lg text-gray-200"
        >
          We help businesses and individuals unlock their full potential with smart,
          scalable solutions.
        </motion.p>

        {/* CTA Button with longer delay */}
        <motion.a
          href="https://wa.me/917895863730"
          target="_blank"
          rel="noopener noreferrer"
          {...scrollAnimation}
          transition={{ ...scrollAnimation.transition, delay: 0.3 }}
          className="mt-6 inline-block bg-[#a67c52] px-8 py-4 rounded-md text-white text-lg font-bold hover:scale-105 transition shadow-lg shadow-[#a67c52]/20"
        >
          Book a Free Consultation
        </motion.a>
      </div>
    </section>
  );
}