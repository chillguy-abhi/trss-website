"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// --- IMAGE IMPORTS ---
import cookImg from "../assets/images/cook.jpg";
import waiterImg from "../assets/images/waiter.jpg";
import housekeepingImg from "../assets/images/housekeeping.jpg";
import kitchenHelperImg from "../assets/images/kitchenhelper.jpg";
import frontDeskImg from "../assets/images/frontdesk.jpg";

const allJobs = [
  { name: "Cook", image: cookImg },
  { name: "Waiter", image: waiterImg },
  { name: "Housekeeping", image: housekeepingImg },
  { name: "Kitchen Helper", image: kitchenHelperImg },
  { name: "Front Office", image: frontDeskImg },
];

export default function Services() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const getImageUrl = (imgData: any) => (typeof imgData === "string" ? imgData : imgData.src);

  return (
    <section id="services" className="min-h-screen bg-[#f5f2ed] pt-10 pb-20 px-6 relative overflow-hidden">
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-semibold text-gray-800"
        >
          Our <span className="text-[#a67c52]">Services</span>
        </motion.h1>

        {/* --- STYLIZED PROCESS SUBHEADING --- */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 flex items-center justify-center gap-3 md:gap-6 text-sm md:text-lg font-bold tracking-widest uppercase"
        >
          <span className="text-[#a67c52] px-2">Consult</span>
          <span className="text-gray-400 text-xl md:text-2xl font-light">→</span>
          <span className="text-[#a67c52] px-2">Match</span>
          <span className="text-gray-400 text-xl md:text-2xl font-light">→</span>
          <span className="text-[#a67c52] px-2">Deploy</span>
        </motion.div>

        {/* Carousel Section */}
        <div className="relative h-[500px] w-full flex items-center justify-center perspective-[2000px] mt-6">
          {allJobs.map((job, i) => {
            const totalItems = allJobs.length;
            const angleStep = (2 * Math.PI) / totalItems;
            const currentAngle = (i * angleStep) - (rotation * angleStep);
            
            const x = Math.sin(currentAngle) * 500; 
            const z = Math.cos(currentAngle) * 150;
            const scale = (z + 250) / 400;
            const opacity = (z + 150) / 300;

            return (
              <motion.div
                key={i}
                animate={{
                  x: x,
                  scale: scale,
                  opacity: opacity,
                  zIndex: Math.round(z + 100),
                  filter: `blur(${z < 0 ? Math.abs(z) / 12 : 0}px)`,
                }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute w-64 h-80 md:w-80 md:h-[400px]"
              >
                <div className="bg-white p-4 rounded-[2.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] border border-white h-full flex flex-col group">
                  <div className="relative flex-1 rounded-[1.8rem] overflow-hidden">
                    <Image
                      src={getImageUrl(job.image)}
                      alt={job.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  </div>
                  <div className="py-5 text-center">
                    <h3 className="text-xl font-bold text-gray-800 tracking-tight">{job.name}</h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Dots */}
        <div className="mt-8 flex justify-center gap-3">
          {allJobs.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-700 ${
                (rotation % allJobs.length + allJobs.length) % allJobs.length === i 
                ? "w-10 bg-[#a67c52]" 
                : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}