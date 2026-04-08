"use client";

import React from "react";

const About = () => {
  return (
    <section id="about" className="py-32 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          {/* Image Side */}
          <div className="flex-1 relative reveal-left">
            <div className="relative z-10 overflow-hidden rounded-[4rem] shadow-2xl ambient-shadow">
               <img
                alt="About Excel IIT"
                className="w-full aspect-[4/5] md:aspect-square object-cover hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6WRUV_upnbWiftXWGiatqUNgNGH3bvIbT__uu12pGQc9iFmJ5eQHiufJstHwHTtRxh0wOS3E5evCQd6Xg2tm3eoFlxlS1Ys59QGU0md-YvVYVrUO5BFQSdP0FLeeU21G5Ax879kvgr9wWGC4p-7sqq3iwSGpIbKsE03je0G-Bz4ypWz5OeEMIQ2eRIzYBd6l7rU7BCkhLNc5_SqE7DtHbYAFcyNEfercotGTM6UNonqJWkYsdxssjAw2-PkUxG3CC6NKw4-a5P38"
              />
            </div>
            
            {/* Trust Badge */}
            <div className="absolute -top-12 -right-12 bg-white/40 backdrop-blur-2xl border border-white/30 p-10 rounded-full hidden lg:flex items-center justify-center z-20 shadow-xl reveal-scale delay-500">
              <div className="text-center">
                <span className="text-primary font-black text-6xl block leading-none">8+</span>
                <span className="text-primary/60 text-[10px] uppercase tracking-[0.2em] font-bold">Years of Trust</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="flex-1 reveal-right">
            <div>
              <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-6 block reveal delay-100">Our Legacy</span>
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-primary mb-8 leading-tight reveal delay-200">
                Established in 2016 to Redefine Academic Coaching
              </h2>
              <p className="text-xl text-on-surface mb-8 font-body leading-relaxed reveal delay-300">
                Excel IIT Academy was founded with a single mission: to provide the highest quality technical and medical entrance coaching to students in Coimbatore. 
              </p>
              <p className="text-on-surface-variant mb-12 font-body leading-relaxed border-l-4 border-secondary-container pl-6 reveal delay-400">
                Over the years, we have grown from a small cohort to a powerhouse of results. Our commitment to local students ensures they don't have to leave the city to find world-class mentorship.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="p-8 bg-white rounded-[2rem] shadow-sm ambient-shadow hover:-translate-y-2 transition-transform duration-500 reveal delay-500">
                  <h5 className="text-secondary font-black text-4xl mb-2">500+</h5>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest font-bold">Total Selections</p>
                </div>
                <div className="p-8 bg-white rounded-[2rem] shadow-sm ambient-shadow hover:-translate-y-2 transition-transform duration-500 reveal delay-600">
                  <h5 className="text-secondary font-black text-4xl mb-2">12+</h5>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest font-bold">State Ranks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
