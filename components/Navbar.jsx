"use client";

import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Courses", href: "#courses" },
    { name: "Results", href: "#results" },
    { name: "About Us", href: "#about" },
    { name: "Faculty", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        scrolled ? "glass-nav h-16 shadow-2xl" : "bg-transparent h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold tracking-tight text-primary font-headline">
          Excel IIT Academy
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-on-surface-variant hover:text-primary transition-colors font-body text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#apply"
            className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg hover:bg-primary-container transition-all hover:scale-105 active:scale-95"
          >
            Enquire Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-primary p-2 focus:outline-none transition-transform active:scale-90 flex items-center justify-center relative z-[60]"
          >
            <span className="material-symbols-outlined text-[32px]">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Premium Full-Screen Overlay */}
      <div
        className={`fixed inset-0 bg-primary/95 backdrop-blur-3xl z-50 md:hidden transition-all duration-700 ease-in-out ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-white font-headline text-4xl font-bold transition-all duration-500 hover:text-secondary ${
                isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          
          <div className={`w-full max-w-xs h-[1px] bg-white/10 my-4 transition-all duration-700 ${isOpen ? 'scale-x-100' : 'scale-x-0'}`} />
          
          <a
            href="#apply"
            onClick={() => setIsOpen(false)}
            className={`w-full max-w-xs py-5 bg-secondary text-white font-black text-center rounded-2xl shadow-2xl tracking-widest text-sm transition-all duration-700 ${
              isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: `400ms` }}
          >
            ENQUIRE NOW
          </a>
          
          <div className="absolute bottom-12 flex gap-8">
             <span className="material-symbols-outlined text-white/40">share</span>
             <span className="material-symbols-outlined text-white/40">alternate_email</span>
             <span className="material-symbols-outlined text-white/40">call</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
