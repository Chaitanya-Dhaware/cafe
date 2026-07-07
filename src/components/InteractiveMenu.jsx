import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function InteractiveMenu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "Veg Starters",
    "Sandwiches",
    "Pizzas",
    "Kulhad & Kulcha",
    "Paratha Pizzas",
    "Maggie",
    "Momos & Rolls"
  ];

  const menuItems = [
    // Veg Starters
    { name: "French Fries", price: 99, category: "Veg Starters", desc: "Classic salted golden crispy fries." },
    { name: "Peri Peri Fries", price: 129, category: "Veg Starters", desc: "Crispy fries tossed in spicy peri peri seasonings." },
    { name: "Cheese Fries", price: 149, category: "Veg Starters", desc: "French fries drenched in hot liquid cheese sauce." },
    { name: "Jalapeno Popper", price: 159, category: "Veg Starters", desc: "Golden fried balls filled with cheese and spicy jalapenos." },
    { name: "Veg Lollipop", price: 149, category: "Veg Starters", desc: "Spiced vegetable sticks coated in crispy crumbs." },
    { name: "Crispy Loaded Fries", price: 159, category: "Veg Starters", desc: "Potato fries topped with bell peppers, corn, and cheese sauce." },
    { name: "Corn Ribs", price: 129, category: "Veg Starters", desc: "Crispy sweet corn ribs tossed in dry mango and chili seasoning." },
    { name: "Cheesy Garlic Bread", price: 149, category: "Veg Starters", desc: "Toasted bread slices topped with butter, fresh garlic, and melted cheese." },
    { name: "Cheese Burst Garlic Bread", price: 169, category: "Veg Starters", desc: "Garlic bread overflowing with molten liquid cheese inside." },
    { name: "Cheesy Balls", price: 149, category: "Veg Starters", desc: "Breaded soft cheese center fried to golden perfection." },
    { name: "Veg Nuggets", price: 149, category: "Veg Starters", desc: "Crispy fried vegetable mixture nuggets served with dip." },
    { name: "Maharaja Kebab", price: 169, category: "Veg Starters", desc: "Royal blend of mashed vegetables and cottage cheese spices." },

    // Sandwiches
    { name: "Paneer Tikka Sandwich", price: 149, category: "Sandwiches", desc: "Grilled paneer cubes marinated in tikka spices with crisp onions." },
    { name: "Cheese Sandwich", price: 109, category: "Sandwiches", desc: "Simple and elegant butter and double cheese slice sandwich." },
    { name: "Chicken Sandwich", price: 149, category: "Sandwiches", desc: "Juicy shredded chicken tossed in mayonnaise and standard herbs." },
    { name: "Chicken Peri Peri Sandwich", price: 159, category: "Sandwiches", desc: "Spiced chicken slices with peri peri dressing inside toasted bread." },
    { name: "Cheese Chicken Sandwich", price: 169, category: "Sandwiches", desc: "Rich grilled sandwich stuffed with seasoned chicken and extra mozzarella." },
    { name: "Paneer Special Sandwich", price: 169, category: "Sandwiches", desc: "Chef's signature sandwich loaded with paneer and unique pink sauce." },
    { name: "Corn Peri Paneer Sandwich", price: 169, category: "Sandwiches", desc: "Combination of sweet corn, paneer cubes, and peri peri mayo." },
    { name: "Club Special Sandwich", price: 199, category: "Sandwiches", desc: "Triple layered sandwich loaded with paneer, veggies, and liquid cheese.", special: true },

    // Pizzas
    { name: "Paneer Style Pizza", price: 179, category: "Pizzas", desc: "Mozzarella cheese pizza topped with tikka paneer cubes and red onion." },
    { name: "Mushroom Cheese Pizza", price: 199, category: "Pizzas", desc: "Earthy sautéed button mushrooms with double cheese on thin crust." },
    { name: "Peri Peri Paneer Pizza", price: 189, category: "Pizzas", desc: "Spiced paneer cubes, capsicum, onion, and red paprika peri peri sauce." },
    { name: "Veg Fresh Pizza", price: 179, category: "Pizzas", desc: "Classic combination of golden corn, onion, and fresh capsicum slices." },
    { name: "Farm Fresh Pizza", price: 199, category: "Pizzas", desc: "Loaded with capsicum, onion, tomato, sweet corn, black olives, and jalapenos." },
    { name: "Cheese Chicken Pizza", price: 199, category: "Pizzas", desc: "Oven-roasted chicken slices, red paprika, and loaded mozzarella cheese." },

    // Kulhad & Kulcha
    { name: "Veg Club Kulhad Pizza", price: 149, category: "Kulhad & Kulcha", desc: "Spiced vegetable and cheese cubes baked inside an authentic clay pot." },
    { name: "Veg Special Kulhad Pizza", price: 169, category: "Kulhad & Kulcha", desc: "Signature clay pot pizza baked with paneer cubes and sweet corn." },
    { name: "Peri Peri Paneer Kulhad", price: 169, category: "Kulhad & Kulcha", desc: "Clay pot cheese bake with paneer tossed in fiery peri peri dressing." },
    { name: "Chicken Special Kulhad", price: 189, category: "Kulhad & Kulcha", desc: "Clay pot loaded with shredded chicken, spices, marinara, and cheese." },
    { name: "Golden Kulcha Pizza", price: 169, category: "Kulhad & Kulcha", desc: "Traditional kulcha flatbread topped with pizza sauce and baked golden." },
    { name: "Paneer Kulcha Pizza", price: 179, category: "Kulhad & Kulcha", desc: "Baked kulcha bread loaded with paneer cubes, onions, and cheese." },
    { name: "Peri Peri Paneer Kulcha", price: 189, category: "Kulhad & Kulcha", desc: "Fluffy kulcha base topped with peri peri paneer and capsicum." },
    { name: "Chilli Cheese Burst Kulcha", price: 189, category: "Kulhad & Kulcha", desc: "Baked kulcha flatbread featuring an explosion of spicy green chili cheese." },
    { name: "Corn Cheese Burst Kulcha", price: 199, category: "Kulhad & Kulcha", desc: "Sweet corn and double cheese burst base baked on kulcha flatbread." },
    { name: "Farm Fresh Kulcha", price: 199, category: "Kulhad & Kulcha", desc: "Baked kulcha base loaded with dynamic garden-fresh vegetables." },

    // Paratha Pizzas
    { name: "Cheese Burst Paratha Pizza", price: 179, category: "Paratha Pizzas", desc: "Indian paratha flatbread topped with heavy mozzarella and liquid cheese sauce." },
    { name: "Veggies Burst Paratha", price: 179, category: "Paratha Pizzas", desc: "Traditional wheat base topped with mixed vegetables and hot cheddar sauce." },
    { name: "Paneer Chilli Burst Paratha", price: 189, category: "Paratha Pizzas", desc: "Spiced paneer, green chilies, and melted cheese baked on Indian paratha flatbread." },
    { name: "Corn Cheese Burst Paratha", price: 189, category: "Paratha Pizzas", desc: "Indian paratha base loaded with sweet golden corn and molten cheese." },
    { name: "Makhani Cheese Burst Paratha", price: 199, category: "Paratha Pizzas", desc: "Rich butter chicken sauce base or makhani paneer base with melted cheese." },

    // Maggie
    { name: "Masala Maggie", price: 119, category: "Maggie", desc: "Classic street-style Maggie noodles tossed in double masala spice." },
    { name: "Veggie Maggie", price: 139, category: "Maggie", desc: "Maggie noodles tossed with sweet corn, onions, green peas, and capsicum." },
    { name: "Peri Peri Maggie", price: 149, category: "Maggie", desc: "Spicy instant noodles tossed in hot African peri peri dry spices." },
    { name: "Farm Fresh Maggie", price: 159, category: "Maggie", desc: "Instant noodles loaded with bell peppers, corn, tomatoes, and mushrooms." },
    { name: "Corn Cheese Maggie", price: 169, category: "Maggie", desc: "Cheesy instant noodles prepared with golden sweet corn kernels." },
    { name: "Double Cheese Maggie", price: 169, category: "Maggie", desc: "Rich instant noodles baked with a canopy of double mozzarella cheese." },

    // Momos & Rolls
    { name: "Veg Steam Momos", price: 130, category: "Momos & Rolls", desc: "Steamed flour wraps stuffed with spiced cabbage, carrot, and onion fill." },
    { name: "Cheese Fried Momos", price: 149, category: "Momos & Rolls", desc: "Fried momos stuffed with mixed vegetables and mozzarella cheese." },
    { name: "Paneer Steamed Momos", price: 149, category: "Momos & Rolls", desc: "Steamed wraps stuffed with marinated cottage cheese cubes." },
    { name: "Kurkure Fried Momos", price: 169, category: "Momos & Rolls", desc: "Momos dipped in crunchy cornflake batter and fried. Extra crispy." },
    { name: "Veggie Grill Roll", price: 140, category: "Momos & Rolls", desc: "Toasted flatbread wrap filled with spiced mixed vegetable patties and mint chutney." },
    { name: "Paneer Tikka Roll", price: 150, category: "Momos & Rolls", desc: "Grilled wrap stuffed with paneer tikka cubes, onions, and capsicum." },
    { name: "Butter Chicken Roll", price: 170, category: "Momos & Rolls", desc: "Flavorsome flatbread roll stuffed with butter chicken gravy and red onions." },
    { name: "Cheese Chicken Roll", price: 180, category: "Momos & Rolls", desc: "Grilled wrap loaded with shredded seasoned chicken and melted mozzarella." }
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
            Gourmet Selection
          </span>
          <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary">
            Explore Our Interactive Menu
          </h4>
          <p className="font-inter text-sm md:text-base text-secondary max-w-xl mx-auto mt-4">
            Filter by categories or search for your favorite snack. Crafted freshly with premium recipes.
          </p>
        </motion.div>

        {/* Search Bar & Category Filters Wrapper */}
        <div className="flex flex-col gap-8 items-center mb-12">
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-secondary/60">
              search
            </span>
            <input
              type="text"
              placeholder="Search dishes (e.g. Cheese, Sandwich, Paratha)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white pl-12 pr-6 py-3.5 rounded-full border border-luxury-gold/30 focus:border-accent-pink focus:outline-none shadow-sm text-sm font-inter text-primary transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex gap-2.5 overflow-x-auto w-full pb-3 no-scrollbar justify-start md:justify-center px-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full font-montserrat text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border ${
                  activeCategory === category
                    ? "bg-accent-pink text-white border-accent-pink shadow-md shadow-accent-pink/20 scale-105"
                    : "bg-white text-secondary border-luxury-gold/30 hover:border-accent-pink hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.name}
                className={`menu-card p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden ${
                  item.special ? "border-luxury-gold/50 bg-gradient-to-br from-white to-luxury-gold/5" : ""
                }`}
              >
                {item.special && (
                  <div className="absolute top-0 right-0 bg-luxury-gold text-white font-montserrat text-[8px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-xl shadow-sm">
                    Must Try
                  </div>
                )}
                <div>
                  <div className="flex justify-between items-baseline mb-2.5 pr-10">
                    <h5 className="font-playfair text-base sm:text-lg font-bold text-primary">
                      {item.name}
                    </h5>
                    <span className="font-playfair text-base font-bold text-accent-pink shrink-0 pl-3">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="font-inter text-xs text-body-text leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="flex justify-between items-center mt-5 pt-4 border-t border-luxury-gold/15">
                  <span className="font-montserrat text-[9px] text-secondary uppercase font-semibold tracking-wider">
                    {item.category}
                  </span>
                  <button className="text-accent-pink font-montserrat text-[10px] font-bold tracking-widest flex items-center gap-0.5 hover:text-luxury-gold transition-colors">
                    ADD
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <span className="material-symbols-outlined text-[48px] text-secondary/40 mb-3 block">
              sentiment_dissatisfied
            </span>
            <p className="font-inter text-sm text-secondary">
              No dishes found matching your criteria. Try searching for something else!
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
