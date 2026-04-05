"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    // Changed bg to a warm, soft stone color (#f5f2ed) to match the premium vibe
    <section id="about" className="min-h-screen bg-[#f5f2ed] pt-16 px-6 relative overflow-hidden">
      
      {/* Optional: Subtle decorative element to add "vibe" */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[#a67c52]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} // Changed to whileInView for better UX
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-center text-gray-800"
        >
          About <span className="text-[#a67c52]">Us</span>
        </motion.h1>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg text-gray-600 text-center max-w-3xl mx-auto leading-relaxed"
        >
          We are a modern consultancy focused on delivering thoughtful solutions
          that help businesses grow with clarity and confidence.
        </motion.p>

        {/* Content */}
        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image Container with a subtle warm border */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }} // Changed to whileInView for better UX
            transition={{ duration: 0.8 }}
            className="p-2 bg-white/50 rounded-3xl shadow-sm border border-white/40"
          >
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Team"
              className="rounded-2xl shadow-lg grayscale-[20%] hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }} // Changed to whileInView for better UX
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-medium text-gray-800 mb-6 tracking-tight flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#a67c52]"></span>
              Who We Are
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Our team blends industry expertise with a calm, strategic approach
              to problem-solving. We believe in building long-term relationships
              and delivering solutions that truly matter.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Whether you're starting out or scaling up, we guide you with
              insights, clarity, and a focus on sustainable success.
            </p>
          </motion.div>
        </div>

        {/* The divider you requested, now styled to match */}
        <div className="mt-20 border-t border-gray-300/50 w-1/2 mx-auto"></div>
      </div>
    </section>
  );
}