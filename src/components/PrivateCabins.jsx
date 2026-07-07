import React, { useRef } from "react";
import { motion } from "framer-motion";

export default function PrivateCabins({ onOpenReservation }) {
  const scrollRef = useRef(null);

  const cabins = [
    {
      title: "Romantic Cabin Setup",
      tagline: "Perfect for Candle-Light Dinners",
      description: "Soundproof partitions, romantic dim rose-gold lighting, and customizable decoration packages designed specifically for couples looking for private dining.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS4F-oAu8RW8mC0qTimKIJTCmPOX4rVUfVXOaPJoA-LhqibqVNanIn9tVjsCLN0SA-fHCUhnyzEfy9v9C7l-FS7xo8Y-w9cfrOuSLPGaHTjprKV4c_pbM7iPCec7Rf5aCunHyZV_o1BkCUMIn-yzMrGhhgpU8we8SgGk4lAWr1_Ru_subzrxQRyFTyfSn7SMh3yUmCrVxP37VUmqZgoDc78hIEhIImCwjBeVbc8HRriOQhzuX8TokkF3LpzEpVPA3M1Q",
    },
    {
      title: "Friends Cozy Corner",
      tagline: "Soundproof and Chill Vibe",
      description: "Equipped with cozy swing seating, soft cushions, and ambient decorations. Perfect for small college group meetups, chats, and board game sessions.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhIG3L4uGYOivUYuIX5zHGmq37UVLbeJTJDcMw15suCfIPRExy7Ds_FAQFT-nc733itjC-onmaCqezPmKgsy3guYmM6QCeRxLRwL6ptK9jnpo_jsBAYC1qPBDX7NZmmEgn5IRzeCHEYPfNN7mFxvAhJVUcJBPAdYyNp5bS895OsRxtfdvL-7QpesEYn0L795xNQan1KvRo_nDl-MDOdzaSjHZEDtx_PirKSkxPN9378W5k5ozHKPGpr7zqg-x5mxcfSg",
    },
    {
      title: "Family Dining Suite",
      tagline: "Spacious & Comfortable",
      description: "Generous seating arrangement with premium glass tables. Designed to host private family dinners, small birthday lunches, or mini get-togethers.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYkfFOBfuYXLzjyhPyjjIuY7u-FZWzmPZDN8puEJT84BwT8XbByXRwFKRcrIjyQhl9ITHNa7G2J0_EsC0GWjt3iCZUbQmZYgTlz9NwswxoPN1FRVoy5IS9C9IExwSD3hIMFNPKExhycX1Tsod-n3uFbIE1kjBHESwaX3Ite0zYu4_v79wJEQzQkk4hRCkI3CnsR-pZR9F-IjrcVnraGPlJOw54RZcgOG7DLWPQKK4hFqI2gMs3O9K6Wr1GmOyHHaUQzA",
    }
  ];

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="cabins" className="py-20 md:py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Background soft pink blur */}
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-secondary-container/20 blur-[100px] rounded-full pointer-events-none -ml-20"></div>

      <div className="max-w-6xl mx-auto">
        {/* Title and Controls */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
              Premium Enclosures
            </span>
            <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary">
              Private Cabin Experience
            </h4>
            <p className="font-inter text-sm md:text-base text-secondary mt-3 max-w-lg">
              Enjoy complete comfort, acoustic privacy, and aesthetic romantic layouts tailored for your gatherings.
            </p>
          </motion.div>

          <div className="flex gap-3 mt-6 md:mt-0 select-none">
            <button
              onClick={() => handleScroll("left")}
              className="w-12 h-12 rounded-full border border-luxury-gold/50 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-white transition-all duration-300 active:scale-90"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button
              onClick={() => handleScroll("right")}
              className="w-12 h-12 rounded-full border border-luxury-gold/50 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-white transition-all duration-300 active:scale-90"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Horizontal Card Slider */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing"
        >
          {cabins.map((cabin, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="flex-shrink-0 w-[290px] sm:w-[380px] md:w-[480px] snap-start"
            >
              <div className="relative h-[240px] sm:h-[320px] rounded-2xl overflow-hidden shadow-lg group">
                <img
                  alt={cabin.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={cabin.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute bottom-6 left-6 right-6 text-left text-white">
                  <span className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-luxury-gold block mb-1">
                    {cabin.tagline}
                  </span>
                  <h5 className="font-playfair text-xl md:text-2xl font-bold mb-1 text-white">
                    {cabin.title}
                  </h5>
                </div>
              </div>

              {/* Description Card Beneath */}
              <div className="mt-4 text-left px-2">
                <p className="font-inter text-xs sm:text-sm text-body-text leading-relaxed mb-4">
                  {cabin.description}
                </p>
                <button
                  onClick={onOpenReservation}
                  className="font-montserrat text-[11px] font-bold text-accent-pink tracking-widest hover:text-luxury-gold transition-colors uppercase inline-flex items-center gap-1 group"
                >
                  Book Cabin Now
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_right_alt
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
