import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      name: "Chaitanya Joshi",
      location: "Nandanvan, Nagpur",
      text: "Best Cafe in Nandanvan! The private cabins are beautiful and completely soundproof. Had an amazing date night with customized balloon decor and delicious food. Highly recommended!",
      stars: 5,
      tag: "Romantic Cabins"
    },
    {
      name: "Sneha Deshmukh",
      location: "Dharampeth, Nagpur",
      text: "Perfect Birthday Setup! We celebrated my sister's birthday here, and the fairy light decoration was magical. Pocket friendly pricing compared to other premium cafes in Nagpur.",
      stars: 5,
      tag: "Perfect Birthday"
    },
    {
      name: "Rahul Verma",
      location: "Medical Square, Nagpur",
      text: "Amazing Food! The Obliss Special Sandwich and Cheese Burst Pizza are mindblowing. The bread is soft and the cheese melt is perfect. Visited with my college friends, loved it.",
      stars: 5,
      tag: "Pocket Friendly"
    },
    {
      name: "Pooja Sharma",
      location: "Sadar, Nagpur",
      text: "Private Cabins are Beautiful! Utmost privacy, clean enclosures, and very cozy seating. Very polite staff and fast service. Best place for couples in Nagpur looking for privacy.",
      stars: 5,
      tag: "Utmost Privacy"
    }
  ];

  // Auto sliding carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section id="reviews" className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent-pink/5 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
            Client Love
          </span>
          <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary">
            What Our Guests Say
          </h4>
        </motion.div>

        {/* Carousel Card Box */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="glass-card w-full max-w-2xl p-8 md:p-12 rounded-3xl shadow-xl flex flex-col justify-between items-center text-center relative"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6 text-luxury-gold select-none">
                {Array.from({ length: reviews[activeIndex].stars }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>

              {/* Review Text */}
              <p className="font-playfair text-lg md:text-2xl text-primary font-medium italic leading-relaxed mb-8">
                "{reviews[activeIndex].text}"
              </p>

              {/* Tag / Category Badge */}
              <span className="bg-accent-pink/15 text-accent-pink font-montserrat text-[10px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 block">
                {reviews[activeIndex].tag}
              </span>

              {/* Client Info */}
              <div>
                <h5 className="font-montserrat text-xs font-bold text-primary uppercase tracking-widest mb-1">
                  {reviews[activeIndex].name}
                </h5>
                <p className="font-inter text-xs text-secondary">
                  {reviews[activeIndex].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Indicator Dots */}
        <div className="flex gap-2.5 justify-center mt-10">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? "bg-accent-pink scale-125 w-6"
                  : "bg-secondary/35 hover:bg-secondary/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
