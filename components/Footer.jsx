"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-tertiary pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 border-b border-white/5 pb-20 mb-12">
        {/* Brand Info */}
        <div className="lg:pr-12 reveal">
          <div className="text-2xl font-bold font-headline text-white mb-8 tracking-tight">
            Excel IIT Academy
          </div>
          <p className="text-blue-100/60 text-sm leading-relaxed font-body mb-8">
            Excellence in coaching since 2016. Empowering students to conquer national entrance exams with confidence, clarity, and uncompromising academic integrity.
          </p>
          <div className="flex gap-4">
             <SocialIcon icon={
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
             } />
             <SocialIcon icon={
               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
             } />
             <SocialIcon icon={
               <span className="material-symbols-outlined text-sm">alternate_email</span>
             } />
          </div>
        </div>

        {/* Quick Links */}
        <div className="reveal delay-100">
          <h5 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Programs</h5>
          <ul className="space-y-4">
            <FooterLink href="#courses">JEE Preparation</FooterLink>
            <FooterLink href="#courses">NEET Coaching</FooterLink>
            <FooterLink href="#courses">Foundation Levels</FooterLink>
            <FooterLink href="#results">Results 2024</FooterLink>
          </ul>
        </div>

        {/* Resources */}
        <div className="reveal delay-200">
          <h5 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Resources</h5>
          <ul className="space-y-4">
            <FooterLink href="#">Free Counseling</FooterLink>
            <FooterLink href="#">Mock Test Series</FooterLink>
            <FooterLink href="#">Student Login</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="lg:pl-8 reveal delay-300">
          <h5 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Newsletter</h5>
          <p className="text-blue-100/60 text-xs font-body mb-8 leading-[1.8]">
            Stay updated with critical exam dates, selection results, and study strategies from our experts.
          </p>
          <div className="flex bg-white/5 rounded-2xl overflow-hidden border border-white/5 focus-within:border-secondary transition-all">
            <input
              type="email"
              placeholder="Email address"
              className="bg-transparent border-0 text-white text-sm px-6 py-4 flex-1 focus:ring-0 placeholder:text-blue-100/20 outline-hidden"
            />
            <button className="bg-secondary px-6 py-4 text-white hover:bg-secondary/80 transition-colors cursor-pointer flex items-center justify-center">
              <span className="material-symbols-outlined text-sm text-white">send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Final Copyright */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 reveal">
        <p className="text-blue-100/30 text-[10px] font-black uppercase tracking-[0.3em]">
          © 2026 Excel IIT Academy. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-blue-100/30 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors">Terms</a>
          <a href="#" className="text-blue-100/30 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors">Privacy</a>
          <a href="#" className="text-blue-100/30 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, children }) => (
  <li>
    <a
      href={href}
      className="text-blue-100/50 hover:text-secondary transition-all font-body text-sm hover:translate-x-1 inline-block"
    >
      {children}
    </a>
  </li>
);

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-blue-100/50 hover:bg-secondary hover:text-white transition-all duration-300 hover:-translate-y-1"
  >
    {icon}
  </a>
);

export default Footer;
