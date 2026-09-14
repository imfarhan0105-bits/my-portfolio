"use client";

import { useState, useEffect } from "react";
import { navLinks, socialLinks } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.5 5 1.9 5 1.9a5.5 5.5 0 0 0-.1 3.8A5.5 5.5 0 0 0 3 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Medium = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42c1.87 0 3.38 2.88 3.38 6.42M24 12c0 3.11-.53 5.62-1.18 5.62-.66 0-1.19-2.51-1.19-5.62s.53-5.62 1.19-5.62C23.47 6.38 24 8.89 24 12z"/>
  </svg>
);

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`w-full z-40 transition-all duration-300 ${scrolled ? 'sticky top-0 bg-paper/95 backdrop-blur-sm border-b-[3px] border-ink shadow-sm' : 'relative bg-paper'}`}>
      
      {/* Heavy top masthead rule when not scrolled */}
      {!scrolled && <div className="w-full h-[4px] bg-ink" />}
      
      <div className={`border-b ${scrolled ? 'border-transparent' : 'border-ink'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-12' : 'h-16 md:h-20'}`}>
            
            <a href="#" className={`font-serif font-bold tracking-tight text-ink uppercase flex items-center h-full transition-all duration-300 ${scrolled ? 'text-xl' : 'text-3xl md:text-4xl'}`}>
              PORTFOLIO
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center h-full">
              <ul className="flex items-center h-full">
                {navLinks.map((link) => (
                  <li key={link.name} className="h-full border-l border-border hover:bg-black/[0.03] transition-colors flex items-center">
                    <a
                      href={link.href}
                      className="px-6 h-full flex items-center font-mono text-[9px] font-bold tracking-[0.25em] text-ink uppercase relative group"
                    >
                      <span className="relative z-10">{link.name}</span>
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                    </a>
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center h-full border-l border-border">
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="px-5 h-full flex items-center text-ink hover:bg-black/[0.03] transition-colors group">
                  <Github className="group-hover:text-accent transition-colors" />
                </a>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="px-5 h-full flex items-center text-ink hover:bg-black/[0.03] transition-colors border-l border-border group">
                  <Linkedin className="group-hover:text-accent transition-colors" />
                </a>
                <a href={socialLinks.medium} target="_blank" rel="noopener noreferrer" className="px-5 h-full flex items-center text-ink hover:bg-black/[0.03] transition-colors border-l border-border group">
                  <Medium className="group-hover:text-accent transition-colors" />
                </a>
              </div>
            </nav>

            {/* Mobile Nav Toggle */}
            <button
              className="md:hidden text-ink h-full px-4 border-l border-border hover:bg-black/[0.03] transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Heavy bottom masthead rule when not scrolled */}
      {!scrolled && <div className="w-full h-[2px] bg-ink" />}
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-paper border-b-[3px] border-ink"
          >
            <nav className="flex flex-col divide-y divide-border">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-[10px] font-bold tracking-[0.25em] text-ink uppercase py-5 px-6 hover:bg-black/[0.03] hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center divide-x divide-border">
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="flex-1 py-5 flex items-center justify-center text-ink hover:bg-black/[0.03] hover:text-accent transition-colors">
                  <Github />
                </a>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 py-5 flex items-center justify-center text-ink hover:bg-black/[0.03] hover:text-accent transition-colors">
                  <Linkedin />
                </a>
                <a href={socialLinks.medium} target="_blank" rel="noopener noreferrer" className="flex-1 py-5 flex items-center justify-center text-ink hover:bg-black/[0.03] hover:text-accent transition-colors">
                  <Medium />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
