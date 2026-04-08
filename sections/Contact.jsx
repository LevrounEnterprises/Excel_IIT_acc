"use client";

import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Left Side: Contact Info */}
          <div className="reveal-left text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-extrabold text-primary mb-12">
              Get in Touch
            </h2>

            <div className="space-y-10 md:space-y-12 text-left">
              <ContactItem
                icon={<span className="material-symbols-outlined text-primary text-2xl">location_on</span>}
                title="Our Location"
                content="Race Course, Coimbatore, Tamil Nadu - 641018"
                delay="delay-100"
              />
              <ContactItem
                icon={<span className="material-symbols-outlined text-primary text-2xl">call</span>}
                title="Call Us"
                content="+91 95430 12340"
                link="tel:+919543012340"
                delay="delay-200"
              />
              <ContactItem
                icon={<span className="material-symbols-outlined text-primary text-2xl">chat</span>}
                title="Follow Us"
                content="@exceliitcbe"
                link="#"
                delay="delay-300"
              />
            </div>

            {/* Real Google Map Embed */}
            <div className="mt-16 h-[350px] md:h-[450px] bg-surface-container-highest rounded-[2.5rem] md:rounded-[3rem] overflow-hidden relative group ambient-shadow border-[6px] md:border-[10px] border-white reveal delay-300">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.3315600494883!2d76.97223707474438!3d11.013726754761405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859ab217036ad%3A0xe5493f063e5e493e!2sRace%20Course%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1712613142010!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
                className="grayscale group-hover:grayscale-0 transition-all duration-1000"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Admission Form */}
          <div
            id="apply"
            className="bg-surface-container-low rounded-[3rem] md:rounded-[4rem] p-8 md:p-16 shadow-inner relative overflow-hidden reveal-right delay-200"
          >
            {/* Background Texture Icon */}
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
              <span className="material-symbols-outlined text-primary text-[150px] md:text-[200px]">
                alternate_email
              </span>
            </div>

            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-headline font-black text-primary mb-4">Start Your Admission</h2>
              <p className="text-on-surface-variant font-body mb-8 md:mb-10 text-sm md:text-base">Register for an entrance test or specialized counseling session.</p>

              <form className="space-y-6 md:space-y-8">
                <FormGroup label="Full Name">
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-6 md:px-8 py-4 md:py-5 rounded-xl md:rounded-2xl bg-surface-container-lowest border-0 focus:ring-2 focus:ring-primary placeholder:text-slate-300 font-body transition-all outline-hidden text-sm md:text-base"
                  />
                </FormGroup>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <FormGroup label="Phone Number">
                    <input
                      type="tel"
                      placeholder="+91"
                      className="w-full px-6 md:px-8 py-4 md:py-5 rounded-xl md:rounded-2xl bg-surface-container-lowest border-0 focus:ring-2 focus:ring-primary placeholder:text-slate-300 font-body transition-all outline-hidden text-sm md:text-base"
                    />
                  </FormGroup>
                  <FormGroup label="Preferred Course">
                    <select className="w-full px-6 md:px-8 py-4 md:py-5 rounded-xl md:rounded-2xl bg-surface-container-lowest border-0 focus:ring-2 focus:ring-primary font-body transition-all appearance-none cursor-pointer outline-hidden text-sm md:text-base">
                      <option>JEE Main / Advanced</option>
                      <option>NEET Preparation</option>
                      <option>Foundation (8th-10th)</option>
                    </select>
                  </FormGroup>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 md:py-6 bg-primary text-white font-black rounded-xl md:rounded-2xl shadow-2xl hover:bg-primary-container transition-all flex items-center justify-center gap-3 tracking-widest text-xs md:text-sm hover:-translate-y-1 active:scale-95"
                >
                  APPLY NOW
                  <span className="material-symbols-outlined text-lg">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactItem = ({ icon, title, content, link, delay }) => (
  <div className={`flex gap-8 group reveal ${delay}`}>
    <div className="w-16 h-16 bg-primary/5 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
      <div className="group-hover:scale-110 transition-transform">
        {icon}
      </div>
    </div>
    <div>
      <h5 className="font-black text-primary text-xl mb-1">{title}</h5>
      {link ? (
        <a href={link} className="text-on-surface-variant hover:text-primary transition-colors font-body leading-relaxed group-hover:underline decoration-secondary underline-offset-4">
          {content}
        </a>
      ) : (
        <p className="text-on-surface-variant font-body leading-relaxed">{content}</p>
      )}
    </div>
  </div>
);

const FormGroup = ({ label, children }) => (
  <div>
    <label className="block text-xs font-black text-primary/50 uppercase tracking-[0.2em] mb-3 ml-2">
      {label}
    </label>
    {children}
  </div>
);

export default Contact;
