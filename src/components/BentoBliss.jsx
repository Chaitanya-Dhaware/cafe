import React from "react";
import { motion } from "framer-motion";

export default function BentoBliss() {
  const cards = [
    {
      title: "Private Dining Cabins",
      description: "Nagpur's favorite spot for candle-light dates, intimate birthday celebrations, and cozy private dinners with absolute comfort and privacy.",
      icon: "king_bed", // king_bed or meeting_room
      color: "bg-on-tertiary-container/10",
      iconColor: "text-accent-pink",
      size: "md:col-span-2 md:row-span-1",
      delay: 0.1
    },
    {
      title: "Affordable Fast Food",
      description: "Gourmet cheese-burst pizzas, loaded burgers, and rolls that fit your budget perfectly without compromising on quality or premium taste.",
      icon: "payments",
      color: "bg-luxury-gold/10",
      iconColor: "text-luxury-gold",
      size: "md:col-span-1 md:row-span-1",
      delay: 0.2
    },
    {
      title: "Instagrammable Ambience",
      description: "Lush floral walls, cozy swings, neon lighting highlights, and a mirror logo spot perfect for capturing aesthetic social media clicks.",
      icon: "photo_camera",
      color: "bg-on-tertiary-container/10",
      iconColor: "text-accent-pink",
      size: "md:col-span-1 md:row-span-1",
      delay: 0.3
    },
    {
      title: "Delicious Craft Cuisine",
      description: "Our signature Obliss Sandwich, cheese-burst parathas, and peri peri kulchas are crafted fresh daily with selected high-quality ingredients.",
      icon: "restaurant",
      color: "bg-luxury-gold/10",
      iconColor: "text-luxury-gold",
      size: "md:col-span-2 md:row-span-1",
      delay: 0.4
    }
  ];

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low relative overflow-hidden">
      {/* Dynamic Background Circle */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-accent-pink/5 blur-[120px] rounded-full pointer-events-none -ml-40 -mb-20"></div>

      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
            Why Bliss?
          </span>
          <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary">
            Curating Unforgettable Experiences
          </h4>
          <p className="font-inter text-sm md:text-base text-secondary max-w-xl mx-auto mt-4 leading-relaxed">
            We focus on creating memorable moments. Here is what makes CAFE O'BLISS Nagpur's most loved hangout destination.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: card.delay }}
              className={`glass-card p-8 rounded-2xl flex flex-col justify-between text-left hover:scale-[1.02] hover:shadow-xl hover:border-accent-pink/30 hover:shadow-accent-pink/5 transition-all duration-500 cursor-default ${card.size}`}
            >
              {/* Top Row: Icon & Action */}
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 ${card.color} rounded-full flex items-center justify-center`}>
                  <span className={`material-symbols-outlined text-[26px] ${card.iconColor}`}>
                    {card.icon}
                  </span>
                </div>
                <span className="material-symbols-outlined text-secondary/35 text-[20px] select-none">
                  arrow_outward
                </span>
              </div>

              {/* Bottom Row: Text content */}
              <div>
                <h5 className="font-playfair text-lg md:text-xl font-bold text-primary mb-2">
                  {card.title}
                </h5>
                <p className="font-inter text-xs md:text-sm text-body-text leading-relaxed line-clamp-3">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
