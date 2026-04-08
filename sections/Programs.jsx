"use client";

import React from "react";

const Programs = () => {
  const courses = [
    {
      title: "JEE Preparation",
      desc: "Comprehensive training for JEE Main & Advanced with a focus on complex problem-solving and speed.",
      features: ["Advanced Concept Mapping", "Weekly Mock Tests"],
      delay: "delay-100",
    },
    {
      title: "NEET Preparation",
      desc: "Intensive medical entrance coaching covering NCERT depth and applied Biology/Physics/Chemistry.",
      features: ["NCERT Centric Approach", "Error Analysis Sessions"],
      delay: "delay-200",
    },
    {
      title: "Foundation Courses",
      desc: "Targeted at Class 8-10 students to build the analytical mindset required for competitive exams.",
      features: ["Analytical Thinking Skills", "NTSE & Olympiad Focus"],
      delay: "delay-300",
    },
  ];

  return (
    <section id="courses" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-20 gap-8 reveal text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-primary mb-6">
              Preparation Programs
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg font-body leading-relaxed">
              Meticulously designed curriculum to bridge the gap between school board exams and national competitive assessments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className={`group bg-surface-container-low p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] hover:bg-primary transition-all duration-700 relative overflow-hidden flex flex-col h-full reveal ${course.delay}`}
            >
              {/* Icon Container */}
              <div className="bg-white w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-[1.5rem] flex items-center justify-center mb-8 md:mb-10 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <span className="material-symbols-outlined text-primary text-[28px] md:text-[32px]">
                  check_circle
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-primary group-hover:text-white mb-6 transition-colors duration-500">
                {course.title}
              </h3>
              
              <p className="text-on-surface-variant group-hover:text-blue-100/70 mb-8 md:mb-10 leading-relaxed font-body text-sm md:text-base flex-grow transition-colors duration-500">
                {course.desc}
              </p>

              <ul className="space-y-4 mb-8 md:mb-10 text-left">
                {course.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-sm font-semibold text-primary group-hover:text-white transition-colors duration-500">
                    <span className="material-symbols-outlined text-secondary group-hover:text-secondary-container text-lg">
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full py-4 md:py-5 border-2 border-primary group-hover:border-white/20 group-hover:bg-white/10 text-primary group-hover:text-white font-black rounded-2xl transition-all duration-500 flex items-center justify-center gap-2 group/btn text-xs md:text-sm tracking-widest">
                LEARN MORE
                <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
