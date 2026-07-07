import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ value, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    // Parse value to find target number
    const target = parseInt(value, 10);
    if (isNaN(target)) {
      setCount(value);
      return;
    }

    const totalMiliseconds = duration * 1000;
    const intervalTime = 30; // 30ms update rate
    const steps = totalMiliseconds / intervalTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const stats = [
    { label: "Happy Souls", value: "1000", suffix: "+" },
    { label: "Private Cabins", value: "12", suffix: "" },
    { label: "Special Gatherings", value: "250", suffix: "+" },
    { label: "Premium Vibe", value: "100", suffix: "%" }
  ];

  return (
    <section id="about" className="py-20 md:py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary-container/20 blur-[120px] rounded-full pointer-events-none -mr-40 -mt-20"></div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column: Image Collage / Single Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[320px] sm:h-[480px] rounded-2xl overflow-hidden shadow-2xl group"
          >
            <img
              alt="Cafe Interior About"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPvR6i0eZI-0MpdfAD3VwyPAFdeug3AiFnF_TeGhOgzcvT0E5DAIdJJd8Vz1znEOaK5RIJA916S7mDAtkdHEN3Ek5Fol9j_xzC4w49032JvimZ1n4V1NIxyfefa7tQBYcT44ubtHjZaRc3cdnN-xO3jEiZ9isJ9-qRaqPn3adyAfAhV5B6UPNoj36aW9N1HuHUgs0yGmU2_vEYKe-4QzZJMcNnjvo7GYwCPchx6GDH-hFLYK17NY0kCkcyrjTfraem3g"
            />
            {/* Absolute badge */}
            <div className="absolute bottom-6 right-6 glass-card px-6 py-4 rounded-xl shadow-lg border border-white/40">
              <span className="block font-playfair font-bold text-3xl md:text-4xl text-accent-pink">
                4.5 ★
              </span>
              <span className="text-[10px] md:text-xs font-montserrat font-semibold text-secondary uppercase tracking-widest">
                Nagpur's Best Vibe
              </span>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Stats Grid */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary mb-6 leading-tight">
                Welcome to <br />
                <span className="text-luxury-gold drop-shadow-sm">CAFE O'BLISS</span>
              </h3>
              <p className="font-inter text-sm md:text-base text-body-text leading-relaxed mb-8">
                Nestled in the heart of Nagpur, CAFE O'BLISS is more than just a destination; it's an experience. Born from a passion for romantic aesthetics, cozy gatherings, and gourmet flavors, we offer a sanctuary for couples, friends, and families seeking memories that last a lifetime.
              </p>
              <p className="font-inter text-sm md:text-base text-body-text leading-relaxed mb-8">
                Whether you're celebrating a special birthday, planning an intimate date night in our private cabins, or simply hanging out over delicious pizzas and burgers, we ensure every detail is wrapped in warmth and luxury.
              </p>
            </motion.div>

            {/* Statistics Counters Grid */}
            <div className="grid grid-cols-2 gap-6 mt-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="border-l-2 border-luxury-gold/50 pl-4 py-1"
                >
                  <span className="block font-playfair text-2xl md:text-3xl font-bold text-primary mb-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="font-montserrat text-[10px] md:text-xs font-semibold text-secondary uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
