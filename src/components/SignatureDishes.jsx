import React from "react";
import { motion } from "framer-motion";

export default function SignatureDishes({ onOpenReservation }) {
  const dishes = [
    {
      title: "Obliss Special Sandwich",
      tagline: "Gourmet Chef Special",
      price: "₹169",
      description: "A huge, triple-layered grilled sandwich loaded with fresh veggies, corn, marinated paneer cubes, and a blend of custom spices with abundant melt-in-your-mouth mozzarella cheese.",
      ingredients: "Marinated Paneer, Corn, Spicy Obliss Mayo, Mozzarella, Capsicum",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuT5oStlmPVK6ORVGRuCDXOuGEt02eZJCT-0SJZ5uZHEkjUbtWYcBPLqlFNGwBZ5P5JpiThfIuxVHA-az4rQr6QqFDGq0I5MV8s1FvIO24BbGYSRJxSe5CXVohvp2o_MGwXVLVJ15U4GMr5Uc6dSmYCyVeOwTkd5OwPu_9AMJtRUR_VNbT5x7NgG5vS3akg4xTjPM91wapZrrzDLkWV-pm1-CkIwAFMWl3rz0DeOBQB58y3Ll9bVStAASA",
      reverse: false
    },
    {
      title: "Cheese Burst Pizza",
      tagline: "Absolute Crowd Favorite",
      price: "₹199",
      description: "Our premium hand-stretched thin crust pizza baked with an internal pocket of rich cheddar cheese sauce, topped with crunchy farm-fresh bell peppers, sweet corn, and a golden mozzarella canopy.",
      ingredients: "Cheddar Cheese Sauce, Mozzarella, Sweet Corn, Capsicum, Olives",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDttJI9wgoLf18TGXbZIgz51EHEBQZ_C6LcJ4a-MTiuZ6cUl8rpMU5gKkDf4HJBgj9VxWZDzVItr4N2bbsDTh5nhb3f9qsolbuMQiwkeASR5NEKm71zSyUGu6ceOHxw4TB8KEPqTDdnSQKcRkLv7Web3YEuy0QP1hqL2DPMDDwSK0UyHKb19SwZd5rKI1mNlR1aQ0m5m8PM1LRC5Ahe2JvkH8Yg0QO3ehN-JXoizlCrQ8YbH5O1mFsv",
      reverse: true
    },
    {
      title: "Crispy Loaded Fries",
      tagline: "Perfect Side Hangout",
      price: "₹159",
      description: "Golden-brown potato fries tossed in salt, loaded with spicy peri peri seasonings, melted cheese blend, jalapeño rings, and drizzled with our signature rose-pink garlic herb sauce.",
      ingredients: "Potato Fries, Peri Peri Spice, Cheddar Blend, Jalapeños, Garlic Herb Dressing",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYiXxW8snxsbEbgepncSSFXRNAsYqPF0UZvcF2rzXGpzNZCYMfz8l8KAfb3hsfdEzcAB1jZ2UH7xrRn3mtpt1NwhCBdjgXVY8PWofB_tKM_ER2GnMEDCBBwCbzAEBJyoVL75_S7tIYkmTJnyJ81sRKIzxppDFyk8h6FBZw2EQ93BOD4ssJ2LIr74xdN5ujry3kaH7bWrEr0XbckOeeBQ6JbVjEYpIaFw2iKOVsKfpFbUJBh8Wy3VCt",
      reverse: false
    }
  ];

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-lowest relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-luxury-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-accent-pink/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
            Signature Treats
          </span>
          <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary">
            Chef's Culinary Masterpieces
          </h4>
          <p className="font-inter text-sm md:text-base text-secondary max-w-xl mx-auto mt-4">
            Handcrafted with love and premium ingredients. Taste the bliss in every single bite.
          </p>
        </motion.div>

        {/* Showcase Alternating Blocks */}
        <div className="space-y-24 md:space-y-36">
          {dishes.map((dish, idx) => (
            <div
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                dish.reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Left/Right Column: Image showcase with zoom */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="w-full lg:w-1/2 h-[260px] sm:h-[360px] rounded-2xl overflow-hidden shadow-2xl relative group"
              >
                <img
                  alt={dish.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={dish.image}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
              </motion.div>

              {/* Left/Right Column: Description */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="w-full lg:w-1/2 text-left"
              >
                <span className="font-montserrat text-[10px] md:text-xs font-bold text-luxury-gold uppercase tracking-[0.22em] block mb-2">
                  {dish.tagline}
                </span>
                
                <div className="flex justify-between items-baseline mb-4">
                  <h5 className="font-playfair text-2xl md:text-4xl font-bold text-primary">
                    {dish.title}
                  </h5>
                  <span className="font-playfair text-xl md:text-2xl font-bold text-accent-pink pl-4">
                    {dish.price}
                  </span>
                </div>

                <p className="font-inter text-sm md:text-base text-body-text leading-relaxed mb-6">
                  {dish.description}
                </p>

                <div className="border-t border-luxury-gold/25 pt-5 mb-8">
                  <span className="font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest block mb-2">
                    Key Ingredients
                  </span>
                  <p className="font-inter text-xs md:text-sm text-body-text italic">
                    {dish.ingredients}
                  </p>
                </div>

                <button
                  onClick={onOpenReservation}
                  className="bg-primary text-white hover:bg-accent-pink font-montserrat text-xs font-bold tracking-widest py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
                >
                  ORDER NOW
                </button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
