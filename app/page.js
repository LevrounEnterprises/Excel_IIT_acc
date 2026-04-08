"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Achievements from "@/sections/Achievements";
import Programs from "@/sections/Programs";
import BatchDetails from "@/sections/BatchDetails";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Footer from "@/components/Footer";
import useReveal from "@/hooks/useReveal";

export default function Page() {
  // Initialize manual scroll-reveal animations
  useReveal();

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Achievements />
      <Programs />
      <BatchDetails />
      <About />
      <Contact />
      <Footer />

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/919543012340"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-10 right-8 z-50 transition-transform bg-[#25D366] p-5 rounded-full text-white shadow-2xl flex items-center gap-3 group animate-bounce hover:scale-110 active:scale-95"
      >
        <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.891 11.891-11.891 3.181 0 6.167 1.24 8.413 3.488 2.248 2.248 3.488 5.232 3.488 8.412 0 6.557-5.332 11.892-11.893 11.892-1.997 0-3.951-.5-5.688-1.448l-6.307 1.656zm6.216-4.084l.327.194c1.474.877 3.178 1.34 4.938 1.34 5.437 0 9.854-4.417 9.854-9.852 0-2.636-1.026-5.115-2.889-6.979-1.863-1.864-4.341-2.891-6.975-2.891-5.437 0-9.854 4.417-9.854 9.854 0 2.112.671 4.167 1.942 5.923l.214.295-1.056 3.868 3.969-1.042zm11.238-5.836c-.301-.15-1.782-.879-2.057-.979-.275-.1-.475-.15-.675.15-.2.3-.775 1.051-.95 1.251-.175.2-.35.225-.651.075-.301-.15-1.269-.468-2.418-1.493-.894-.797-1.497-1.783-1.673-2.083-.176-.3-.019-.462.13-.611.135-.133.3-.349.45-.523.15-.174.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.626-.925-2.227-.243-.585-.49-.505-.675-.514-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8 0-.201-.3-.375-1.05-.85-1.501-.475-.45-1.225-.625-1.85-.625-2.026-.001-3.669 1.641-3.669 3.668 0 1.21.6 2.309 1.517 3.001l-.001.002c.002.003.004.005.007.008.125.122.253.242.385.358 2.056 1.83 4.996 3.036 8.356 3.036 3.359 0 6.299-1.206 8.356-3.036.132-.116.26-.236.385-.358.003-.003.005-.005.007-.008l-.001-.002c.917-.692 1.517-1.791 1.517-3.001 0-2.027-1.644-3.669-3.669-3.669z"/></svg>
        <span className="font-bold text-sm hidden lg:inline-block pr-2">WhatsApp Support</span>
      </a>

      {/* Premium Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-surface/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,42,88,0.2)] rounded-3xl grid grid-cols-4 py-4 px-2 z-50 border border-white/20">
        <MobileNavLink href="#" icon={<span className="material-symbols-outlined text-[22px]">home</span>} label="Home" active />
        <MobileNavLink href="#courses" icon={<span className="material-symbols-outlined text-[22px]">school</span>} label="Courses" />
        <MobileNavLink href="#results" icon={<span className="material-symbols-outlined text-[22px]">emoji_events</span>} label="Results" />
        <MobileNavLink href="tel:+919543012340" icon={<span className="material-symbols-outlined text-[22px]">call</span>} label="Call" />
      </div>
    </main>
  );
}

function MobileNavLink({ href, icon, label, active = false }) {
  return (
    <a
      href={href}
      className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${
        active ? "text-primary scale-110" : "text-on-surface-variant/50"
      } hover:text-primary`}
    >
      <div className={`${active ? "bg-primary/10 p-2 rounded-xl" : ""}`}>
        {icon}
      </div>
      <span className="text-[10px] font-black uppercase tracking-wider scale-90">{label}</span>
    </a>
  );
}
