"use client";

import React from "react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-surface pt-32 pb-20 md:py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="z-10 reveal-left text-center md:text-left">
          <span className="inline-block py-1.5 px-4 rounded-full bg-secondary-container text-on-secondary-container text-[10px] md:text-xs font-bold mb-6 md:mb-8 tracking-widest uppercase reveal delay-200">
            Coimbatore's Premier Coaching
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-headline font-extrabold text-primary leading-[1.15] md:leading-[1.1] tracking-tight mb-8 reveal delay-300">
            Your Journey to <span className="text-secondary">IIT/NEET</span> Success Starts Here
          </h1>
          <p className="text-base md:text-lg text-on-surface-variant mb-10 md:mb-12 max-w-lg mx-auto md:mx-0 leading-relaxed font-body reveal delay-400">
            Expert coaching for Class 11-12 students with a focus on conceptual clarity, rigorous practice, and personalized mentorship in Coimbatore.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 reveal delay-500 justify-center md:justify-start">
            <a
              href="#apply"
              className="px-10 py-5 bg-primary text-on-primary rounded-2xl font-bold text-center shadow-xl hover:bg-primary-container transition-all hover:-translate-y-1 active:scale-95 text-sm"
            >
              Enquire Now
            </a>
            <a
              href="#courses"
              className="px-10 py-5 bg-surface-container-highest text-primary rounded-2xl font-bold text-center hover:bg-surface-container-high transition-all hover:-translate-y-1 active:scale-95 text-sm"
            >
              Explore Programs
            </a>
          </div>
        </div>

        {/* Right Content / Image Area */}
        <div className="relative group reveal-right delay-200 px-4 md:px-0 mt-8 md:mt-0">
          {/* Asymmetric Background Shape */}
          <div className="absolute -inset-4 md:-inset-6 bg-primary/5 rounded-[3rem] transform rotate-3 group-hover:rotate-1 transition-transform duration-1000"></div>
          
          <img
            alt="Academic Excellence"
            className="relative rounded-[2.5rem] md:rounded-[4rem] w-full aspect-[4/5] md:aspect-[4/5] object-cover shadow-2xl border-white border-[8px] md:border-[12px] group-hover:scale-[1.02] transition-transform duration-1000"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA-Mu6WvcQ95GjUZwz5kwYg1zuMWanJs-5yFoKzTDhSTCiFehBqL7J5XEda5GVp__yHQcUwkoDdmPBcmyP1nJlCNISHNo5nj67bv6myJkTkUu_oMqt7LXg4lC_mFY8qdGFiJDK7IYzFPflu6lzSu5uX-aZbZOnU6TNmi6rVr60v_mdRI4v5_XEzNRlb8Nr9EGZLfODw2Gl_M95M5DyaS8S0wVrSzKXN-8RjgJJQpsDacwFjM5yPgEqYtV5_J6sozRxMg-p47NvafY"
          />
          
          {/* Stats Overlay */}
          <div className="absolute -bottom-6 -left-2 md:-bottom-8 md:-left-8 bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl max-w-[160px] md:max-w-[220px] ambient-shadow reveal-scale delay-500">
            <p className="text-primary font-bold text-3xl md:text-4xl mb-1">98%</p>
            <p className="text-on-surface-variant text-[10px] md:text-sm font-medium leading-[1.3] font-body">
              Student Satisfaction & Success Rate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
