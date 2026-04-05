"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "../assets/images/trsslogo2.png";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "services", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const linkStyle = (id: string) =>
    `transition-all duration-300 font-medium ${
      active === id
        ? "text-[#a67c52] font-semibold"
        : scrolled
        ? "text-gray-700 hover:text-[#a67c52]"
        : "text-white hover:text-[#a67c52]"
    }`;

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white border-b border-gray-100 shadow-sm py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="w-full px-4 md:px-10 flex justify-between items-center">
        
        {/* --- LOGO & NAME GROUP --- */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {/* Circular Logo Wrapper */}
          <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-[#a67c52] bg-white shadow-sm shrink-0 transition-transform group-hover:scale-105">
            <Image
              src={logoImg}
              alt="TRSS Logo"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Name and MCA Stack */}
          <div className="flex flex-col leading-tight">
            <span className={`text-sm md:text-lg lg:text-xl font-bold tracking-tight transition-colors ${
              scrolled ? "text-gray-800" : "text-red-400"
            }`}>
              Thapa Resourcement & Security Solutions (OPC) PVT. LTD
            </span>
            <span className={`text-[9px] md:text-[11px] font-medium tracking-widest uppercase opacity-80 transition-colors ${
              scrolled ? "text-gray-500" : "text-gray-300"
            }`}>
              MCA No: U78300UT2024OPC016940
            </span>
          </div>
        </div> 

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 lg:gap-8 items-center">
          <a href="#home" className={linkStyle("home")}>Home</a>
          <a href="#about" className={linkStyle("about")}>About</a>
          <a href="#services" className={linkStyle("services")}>Services</a>
          <a href="#contact" className={linkStyle("contact")}>Contact</a>

          <motion.a
            href="https://wa.me/917895863730"
            target="_blank"
            rel="noopener noreferrer"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.05, backgroundColor: "#8e653d" }}
            className="bg-[#a67c52] text-white px-5 py-2 rounded-md transition shadow-lg shadow-[#a67c52]/20 inline-block font-medium text-sm"
          >
            Book a Call
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden text-2xl ${
            scrolled ? "text-gray-800" : "text-white"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white px-6 py-8 flex flex-col gap-6 text-gray-700 shadow-2xl font-medium border-b border-gray-100"
          >
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a
              href="https://wa.me/917895863730"
              className="bg-[#a67c52] text-white px-6 py-3 rounded-md text-center font-bold"
              onClick={() => setMenuOpen(false)}
            >
              Book a Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}