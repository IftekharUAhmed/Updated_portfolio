"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";
import { Magnetic } from "@/components/Magnetic";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#050B14]/70 border-sky-400/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-[#050B14]/40 border-white/5"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 flex justify-between items-center transition-all duration-300 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        <Link href="#" className="text-2xl font-bold tracking-tighter text-white">
          IFTI<span className="text-sky-400">.</span>
        </Link>

        <div className="hidden md:flex space-x-2">
          {navLinks.map((link) => (
            <Magnetic key={link.href} strength={0.25}>
              <a
                href={link.href}
                className="relative px-3 py-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold tracking-wide"
              >
                {link.label}
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          <Magnetic strength={0.25} className="hidden md:inline-block">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex px-5 py-2 rounded-lg border border-white/10 hover:border-sky-400 hover:text-sky-400 transition-all text-sm font-medium"
            >
              Hire Me
            </a>
          </Magnetic>
          <Magnetic strength={0.25} className="hidden md:inline-block">
            <a
              href="/resume.pdf"
              download={siteConfig.resumeFileName}
              className="inline-flex px-5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium text-white items-center gap-2"
            >
              <Download size={16} aria-hidden="true" /> Resume
            </a>
          </Magnetic>
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/10 text-white hover:border-sky-400/50 transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-white/5 bg-[#050B14]/95 backdrop-blur-xl"
          >
            <div className="flex flex-col px-6 py-6 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-base font-semibold tracking-wide py-3 px-2 rounded-lg"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-3 rounded-lg border border-white/10 hover:border-sky-400 hover:text-sky-400 transition-all text-sm font-medium text-center"
                >
                  Hire Me
                </a>
                <a
                  href="/resume.pdf"
                  download={siteConfig.resumeFileName}
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium text-white flex items-center justify-center gap-2"
                >
                  <Download size={16} aria-hidden="true" /> Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
