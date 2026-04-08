"use client";

import React from "react";

const BatchDetails = () => {
  const batches = [
    { name: "Excel Regular", type: "Weekday", time: "04:30 PM - 07:30 PM", duration: "1 Year / 2 Years", delay: "delay-100" },
    { name: "Elite Weekend", type: "Weekend", time: "09:30 AM - 04:30 PM", duration: "2 Years", delay: "delay-200" },
    { name: "Crash Course", type: "Intensive", time: "09:00 AM - 05:00 PM", duration: "45 Days", delay: "delay-300" },
  ];

  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[4rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,42,88,0.3)] flex flex-col lg:flex-row relative reveal-scale">
          {/* Decorative Gradient Flare */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-400/10 to-transparent pointer-events-none" />
          
          <div className="lg:w-1/3 p-12 lg:p-20 flex flex-col justify-center bg-tertiary relative z-10 reveal-left delay-200">
            <h2 className="text-white text-4xl font-headline font-bold mb-8">Upcoming Batch Details</h2>
            <p className="text-blue-100/70 mb-12 font-body leading-relaxed">
              Limited seats per batch to ensure personalized attention and optimal learning outcomes. Register early to secure your spot.
            </p>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-secondary-container/10 flex items-center justify-center group-hover:bg-secondary-container/20 transition-all">
                  <span className="material-symbols-outlined text-secondary-container text-2xl">
                    calendar_today
                  </span>
                </div>
                <span className="text-white font-semibold text-lg">New Batch starts Every Monday</span>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-secondary-container/10 flex items-center justify-center group-hover:bg-secondary-container/20 transition-all">
                  <span className="material-symbols-outlined text-secondary-container text-2xl">
                    group_work
                  </span>
                </div>
                <span className="text-white font-semibold text-lg">Max 25 Students per Batch</span>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 p-8 lg:p-20 overflow-x-auto relative z-10 reveal-right delay-200">
            <table className="w-full text-left text-white border-separate border-spacing-y-4">
              <thead>
                <tr className="text-blue-200/50 uppercase text-[10px] tracking-[0.3em] font-black">
                  <th className="pb-6 px-6 font-bold">Batch Name</th>
                  <th className="pb-6 px-6 font-bold">Type</th>
                  <th className="pb-6 px-6 font-bold">Timings</th>
                  <th className="pb-6 px-6 font-bold">Duration</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch, idx) => (
                  <tr
                    key={idx}
                    className={`bg-white/5 hover:bg-white/10 transition-all duration-300 group cursor-default reveal ${batch.delay}`}
                  >
                    <td className="py-8 px-6 font-black text-xl rounded-l-[2rem] group-hover:text-secondary-container transition-colors">
                      {batch.name}
                    </td>
                    <td className="py-8 px-6 text-sm font-medium text-blue-100/80">
                      {batch.type}
                    </td>
                    <td className="py-8 px-6 text-sm font-medium text-blue-100/80 italic font-body">
                      {batch.time}
                    </td>
                    <td className="py-8 px-6 text-sm font-bold text-secondary-container rounded-r-[2rem]">
                      {batch.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BatchDetails;
