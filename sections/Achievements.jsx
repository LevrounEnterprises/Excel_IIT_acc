"use client";

import React from "react";

const Achievements = () => {
  return (
    <section id="results" className="py-20 md:py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20 reveal">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-primary mb-6">
            Our Achievements
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-base md:text-lg font-body leading-relaxed">
            Student selections and achievements for the 2023/2024 academic cycle highlighting our commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          {/* Main Card - Big Bento */}
          <div className="md:col-span-2 md:row-span-2 bg-primary p-8 md:p-12 rounded-[2.5rem] flex flex-col justify-end min-h-[350px] md:min-h-[450px] relative overflow-hidden group shadow-2xl reveal-left">
            <div className="absolute top-0 right-0 p-8 md:p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000">
              <span className="material-symbols-outlined text-[120px] md:text-[160px] text-white">
                military_tech
              </span>
            </div>
            <h3 className="text-white text-3xl md:text-4xl font-bold mb-4 relative z-10">NEET 2024</h3>
            <p className="text-blue-100/80 text-base md:text-lg mb-8 md:mb-10 relative z-10 font-body leading-relaxed">
              Record-breaking results with top ranks in Tamil Nadu, securing positions in medical institutions.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-6 relative z-10">
              <div className="bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all flex-1 min-w-[120px]">
                <span className="block text-white font-bold text-2xl md:text-3xl">45+</span>
                <span className="text-blue-200 text-[10px] md:text-xs uppercase tracking-widest font-bold">Medical Seats</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all flex-1 min-w-[120px]">
                <span className="block text-white font-bold text-2xl md:text-3xl">12</span>
                <span className="text-blue-200 text-[10px] md:text-xs uppercase tracking-widest font-bold">Top 100 Ranks</span>
              </div>
            </div>
          </div>

          {/* Medium Cards */}
          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group ambient-shadow reveal delay-100 min-h-[220px]">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
              <span className="material-symbols-outlined text-secondary group-hover:text-white transition-colors">
                workspace_premium
              </span>
            </div>
            <div>
              <h3 className="text-primary font-bold text-xl md:text-2xl mb-2">JEE Advanced</h3>
              <p className="text-on-surface-variant font-body text-sm leading-relaxed">
                Top percentile scorers joining IIT Madras and IIT Bombay.
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group ambient-shadow reveal delay-200 min-h-[220px]">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
              <span className="material-symbols-outlined text-secondary group-hover:text-white transition-colors">
                emoji_events
              </span>
            </div>
            <div>
              <h3 className="text-primary font-bold text-xl md:text-2xl mb-2">KVPY Scholars</h3>
              <p className="text-on-surface-variant font-body text-sm leading-relaxed">
                Developing the next generation of scientific researchers.
              </p>
            </div>
          </div>

          {/* Wide Card */}
          <div className="md:col-span-2 bg-secondary-container p-8 md:p-12 rounded-[2.5rem] flex flex-col sm:flex-row items-center gap-8 md:gap-10 hover:shadow-2xl transition-all duration-500 reveal-right delay-300">
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-on-secondary-container font-black text-2xl md:text-3xl mb-4 italic">2023 RECAP</h3>
              <p className="text-on-secondary-container/70 text-sm md:text-base leading-relaxed font-body">
                A year of unparalleled academic excellence and consistent growth across all domains. Over 200+ students qualified for premiere national institutions.
              </p>
            </div>
            <div className="opacity-20 flex-shrink-0 group-hover:scale-110 transition-transform duration-700">
              <span className="material-symbols-outlined text-[60px] md:text-[80px] text-on-secondary-container">
                trending_up
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
