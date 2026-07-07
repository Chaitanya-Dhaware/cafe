import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BirthdaySection({ onOpenReservation }) {
  const [confetti, setConfetti] = useState([]);

  // Trigger confetti falling on hover or mount
  useEffect(() => {
    const pieces = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage
      delay: Math.random() * 5, // seconds
      duration: 3 + Math.random() * 4, // seconds
      size: 6 + Math.random() * 8, // pixels
      color: ["#FF4F87", "#D4AF37", "#FFFFFF", "#FFC0CB", "#FFE4E1"][
        Math.floor(Math.random() * 5)
      ],
    }));
    setConfetti(pieces);
  }, []);

  return (
    <section
      id="birthday"
      className="relative py-24 md:py-36 overflow-hidden bg-black text-white"
    >
      {/* Immersive Background Image with Parallax & Brightness */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-50">
        <img
          alt="Birthday Celebration Cafe Setup"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkEWhxqYqXcJR9c2ZsIBQLbcSSGBPXrhkg02kAfmdpGn2Cbs7ydaVAxvzTnF9BGHUymGJCDbov-FmUL-BFcSqi8lxbNgo6ziydX112kopGtQrC2Ua0uNi56-MELcPt6l8Ly8cCtjEDsomjuxcar1qS43qxuYgEv-CUg3HkNIGjHqZJHT7jIn6xvz4HepteFFSkpiTx1jNGMV1OST9sjskPSbpFqywR2EoAqYNya-fabJu7u1odm0hF"
        />
        {/* Dark overlay & vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
      </div>

      {/* Fairy Lights Overlay (CSS) */}
      <div className="absolute top-0 left-0 w-full h-8 flex justify-around pointer-events-none select-none z-10 opacity-80">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 1.5 + (i % 3) * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-2.5 h-2.5 rounded-full shadow-lg"
            style={{
              backgroundColor: i % 2 === 0 ? "#D4AF37" : "#FF4F87",
              boxShadow: `0 0 10px ${i % 2 === 0 ? "#D4AF37" : "#FF4F87"}`,
            }}
          />
        ))}
      </div>

      {/* Confetti Fall Container */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="confetti-piece"
            style={{
              left: `${piece.left}%`,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-20 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-montserrat text-xs md:text-sm font-semibold text-luxury-gold tracking-[0.3em] uppercase block mb-4"
        >
          Magical Gatherings
        </motion.span>

        <motion.h4
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-playfair text-[32px] sm:text-[48px] md:text-[64px] font-bold text-white mb-6 leading-tight"
        >
          Celebrate Every <br className="hidden sm:inline" />
          <span className="text-accent-pink drop-shadow-[0_2px_12px_rgba(255,79,135,0.4)]">
            Special Moment
          </span>
        </motion.h4>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-inter text-sm md:text-base text-white/80 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          From surprise romantic birthday bashes to cozy anniversaries and family meetups, our dedicated events team designs gorgeous customized setups with stunning lights, balloons, and fresh flowers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button
            onClick={onOpenReservation}
            className="bg-luxury-gold text-primary font-montserrat text-xs font-bold tracking-widest py-4 px-10 rounded-full hover:scale-105 active:scale-95 hover:bg-white hover:text-primary transition-all duration-300 shadow-xl"
          >
            BOOK YOUR CELEBRATION
          </button>
        </motion.div>
      </div>

      {/* Floating Balloon Decoration (CSS illustration) */}
      <div className="absolute -bottom-16 left-[5%] pointer-events-none select-none z-10 opacity-20">
        <div className="w-20 h-28 bg-accent-pink rounded-t-full rounded-b-[40px] relative shadow-lg">
          <div className="w-[2px] h-20 bg-white/40 absolute top-full left-1/2 -translate-x-1/2"></div>
        </div>
      </div>
      <div className="absolute -bottom-10 right-[8%] pointer-events-none select-none z-10 opacity-25">
        <div className="w-16 h-24 bg-luxury-gold rounded-t-full rounded-b-[35px] relative shadow-lg">
          <div className="w-[2px] h-20 bg-white/40 absolute top-full left-1/2 -translate-x-1/2"></div>
        </div>
      </div>
    </section>
  );
}
