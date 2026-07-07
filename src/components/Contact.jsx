import React from "react";
import { motion } from "framer-motion";

export default function Contact({ onOpenReservation }) {
  return (
    <section id="contact" className="py-20 md:py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-secondary-container/20 blur-[100px] rounded-full pointer-events-none -mr-20 -mb-20"></div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          {/* Left Column: Contact details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between"
          >
            <div className="text-left">
              <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
                Reach Us
              </span>
              <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary mb-6">
                Get In Touch & Visit Us
              </h4>
              <p className="font-inter text-sm md:text-base text-secondary mb-10 max-w-md leading-relaxed">
                Whether you want to reserve a cozy private cabin for a romantic date, plan a gorgeous surprise birthday party, or just ask about our menu options - we'd love to hear from you.
              </p>
            </div>

            {/* Details Grid */}
            <div className="space-y-6 text-left mb-10">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-accent-pink/10 flex items-center justify-center text-accent-pink shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h6 className="font-montserrat text-xs font-bold text-primary uppercase tracking-widest mb-1">
                    Address Location
                  </h6>
                  <p className="font-inter text-sm text-body-text">
                    CAFE O'BLISS, Plot No. 12, Near Nandanvan Chowk, Nandanvan, Nagpur - 440009
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <h6 className="font-montserrat text-xs font-bold text-primary uppercase tracking-widest mb-1">
                    Call / WhatsApp
                  </h6>
                  <p className="font-inter text-sm text-body-text">
                    +91 98765 43210 / +91 87654 32109
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <h6 className="font-montserrat text-xs font-bold text-primary uppercase tracking-widest mb-1">
                    Opening Hours
                  </h6>
                  <p className="font-inter text-sm text-body-text">
                    Open Daily: 11:00 AM - 11:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-4 justify-start">
              <button
                onClick={onOpenReservation}
                className="bg-on-tertiary-container text-white font-montserrat text-xs font-bold tracking-widest py-3.5 px-8 rounded-full glow-pink hover:scale-105 active:scale-95 hover:bg-accent-pink transition-all duration-300"
              >
                BOOK A TABLE
              </button>
              <a
                href="tel:+919876543210"
                className="border-2 border-luxury-gold text-luxury-gold font-montserrat text-xs font-bold tracking-widest py-3.5 px-8 rounded-full hover:bg-luxury-gold hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">call</span>
                CALL NOW
              </a>
            </div>
          </motion.div>

          {/* Right Column: Google Maps embedded iframe */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full h-[320px] lg:h-auto rounded-2xl overflow-hidden shadow-lg border border-luxury-gold/20"
          >
            {/* Embedded Google Map (Nagpur Nandanvan locator) */}
            <iframe
              title="Cafe O'Bliss Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.464197368551!2d79.11470437430755!3d21.133917883908865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0c1bdf7fec3%3A0x8e8749a909623e16!2sNandanvan%2C%20Nagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full border-0 grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
