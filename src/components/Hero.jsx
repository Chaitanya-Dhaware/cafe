import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero({ onOpenReservation }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  // Parallax transform for background elements
  const yBg = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityBg = useTransform(scrollY, [0, 500], [0.8, 0.2]);
  const scaleBg = useTransform(scrollY, [0, 500], [1, 1.1]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 35,
        y: (e.clientY - window.innerHeight / 2) / 35,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleScrollToMenu = (e) => {
    e.preventDefault();
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      window.scrollTo({
        top: menuEl.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background"
    >
      {/* Parallax Background Collage */}
      <motion.div
        style={{ y: yBg, opacity: opacityBg, scale: scaleBg }}
        className="absolute inset-0 z-0 select-none pointer-events-none"
      >
        <img
          alt="Cafe Interior Collage"
          className="w-full h-full object-cover object-center"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA58NCkm3iw9f1izbFpMkPtMAgYmGXcDf78kqCTS1XUGNKnnozWRTnag2URf44iIdFZ_D3iDxQI2Iirwbkcf1tcyun3COK5b7Qtu8T-5U0q7N-H8X3hk_9d_YjNVjCw1g-sU0zdqCteRdGrhcP-GNpsh61hT9QRX5C7yeRWijxbrFE2NbqjXNNUH3umH2YxD2XAaGUL4NrYcidTJkh2t6QjSrm9UPhGf4bxRvrQz_asKnLGGWR0v6FiNUNk67DvpPG6uQ"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/35 to-black/25"></div>
      </motion.div>

      {/* Floating Animated Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/10 w-[300px] h-[300px] bg-accent-pink/15 blur-[80px] rounded-full"
        />
        <motion.div
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/10 w-[350px] h-[350px] bg-luxury-gold/10 blur-[90px] rounded-full"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-12 w-full text-center max-w-4xl mx-auto">
        {/* Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-luxury-gold/25 backdrop-blur-md px-5 py-1.5 rounded-full border border-luxury-gold/40 mb-6 shadow-sm select-none"
        >
          <span
            className="material-symbols-outlined text-luxury-gold text-base"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span className="font-montserrat text-xs md:text-sm font-semibold text-white tracking-wider">
            ★★★★★ 4.5 Rated in Nagpur
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-[38px] sm:text-[54px] md:text-[72px] font-bold text-white mb-6 leading-tight drop-shadow-md"
        >
          Nagpur's Most <span className="text-accent-pink drop-shadow-[0_2px_10px_rgba(255,79,135,0.4)]">Instagrammable</span> Café
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-montserrat text-sm sm:text-base md:text-lg text-white/90 font-medium tracking-[0.15em] mb-10 max-w-2xl mx-auto leading-relaxed uppercase"
        >
          Private Cabins • Delicious Food • Birthday Celebrations • Cozy Ambience
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto"
        >
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto bg-on-tertiary-container text-white font-montserrat text-xs font-bold tracking-widest py-4 px-8 rounded-full glow-pink hover:scale-105 active:scale-95 hover:bg-accent-pink transition-all duration-300 shadow-lg"
          >
            RESERVE A TABLE
          </button>
          <button
            onClick={handleScrollToMenu}
            className="w-full sm:w-auto border-2 border-luxury-gold/80 text-luxury-gold font-montserrat text-xs font-bold tracking-widest py-4 px-8 rounded-full hover:bg-luxury-gold hover:text-white transition-all duration-300 backdrop-blur-sm"
          >
            EXPLORE MENU
          </button>
        </motion.div>
      </div>

      {/* Floating Interactive Badges with Mouse Parallax (hidden on mobile) */}
      <motion.div
        animate={{
          x: mousePosition.x * -0.5,
          y: mousePosition.y * -0.5,
        }}
        className="hidden lg:flex absolute bottom-24 left-[10%] glass-card p-4 rounded-xl items-center gap-3 shadow-lg select-none"
      >
        <div className="bg-accent-pink w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md">
          <span className="material-symbols-outlined">meeting_room</span>
        </div>
        <div className="text-left">
          <p className="font-montserrat text-xs font-bold text-primary uppercase tracking-wider">Private</p>
          <p className="font-inter text-xs text-secondary">Cabins Available</p>
        </div>
      </motion.div>

      <motion.div
        animate={{
          x: mousePosition.x * 0.7,
          y: mousePosition.y * 0.7,
        }}
        className="hidden lg:flex absolute top-32 right-[12%] glass-card p-4 rounded-xl items-center gap-3 shadow-lg select-none"
      >
        <div className="bg-luxury-gold w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md">
          <span className="material-symbols-outlined">cake</span>
        </div>
        <div className="text-left">
          <p className="font-montserrat text-xs font-bold text-primary uppercase tracking-wider">Birthday</p>
          <p className="font-inter text-xs text-secondary">Decorations & Area</p>
        </div>
      </motion.div>

      <motion.div
        animate={{
          x: mousePosition.x * -0.3,
          y: mousePosition.y * 0.4,
        }}
        className="hidden lg:flex absolute bottom-36 right-[15%] glass-card p-4 rounded-xl items-center gap-3 shadow-lg select-none"
      >
        <div className="bg-primary w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md">
          <span className="material-symbols-outlined">favorite</span>
        </div>
        <div className="text-left">
          <p className="font-montserrat text-xs font-bold text-primary uppercase tracking-wider">Nagpur's</p>
          <p className="font-inter text-xs text-secondary">Cozy Dining Space</p>
        </div>
      </motion.div>

      {/* Cinematic Mouse Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center opacity-85 select-none pointer-events-none">
        <span className="font-montserrat text-[9px] text-white tracking-[0.3em] uppercase mb-1">Scroll</span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-[20px] h-[32px] border-2 border-white/80 rounded-full flex justify-center p-1"
        >
          <div className="w-[4px] h-[8px] bg-white rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}
