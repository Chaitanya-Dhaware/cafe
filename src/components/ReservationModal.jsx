import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReservationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    seating: "Private Cabin",
    decor: "None"
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      seating: "Private Cabin",
      decor: "None"
    });
    setSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-background w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-luxury-gold/30 p-8 relative flex flex-col"
          >
            {/* Close Icon Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-secondary hover:text-primary hover:rotate-90 transition-all p-1"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            {!success ? (
              <>
                {/* Header */}
                <div className="text-center mb-6">
                  <span className="material-symbols-outlined text-accent-pink text-[36px] mb-2 block">
                    calendar_month
                  </span>
                  <h4 className="font-playfair text-2xl md:text-3xl font-bold text-primary">
                    Reserve a Cabin & Table
                  </h4>
                  <p className="font-inter text-xs text-secondary mt-1">
                    Book your intimate slot. We will confirm your cabin availability.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="98765 XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                        Reservation Date
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                        Preferred Time Slot
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Guests & Seating Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                        Number of Guests
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests (Couple)</option>
                        <option value="3-4">3 - 4 Guests</option>
                        <option value="5-8">5 - 8 Guests</option>
                        <option value="9+">9+ (Mini Party)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                        Seating Preference
                      </label>
                      <select
                        value={formData.seating}
                        onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                        className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                      >
                        <option value="Private Cabin">Romantic Private Cabin</option>
                        <option value="Swing Corner">Cozy Swing Corner</option>
                        <option value="Open Dining">Standard Open Table</option>
                      </select>
                    </div>
                  </div>

                  {/* Custom Decoration Pack */}
                  <div>
                    <label className="block font-montserrat text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">
                      Celebration Decoration Package
                    </label>
                    <select
                      value={formData.decor}
                      onChange={(e) => setFormData({ ...formData, decor: e.target.value })}
                      className="w-full bg-white border border-luxury-gold/25 px-4 py-2.5 rounded-full text-xs font-inter text-primary focus:border-accent-pink focus:outline-none transition-colors"
                    >
                      <option value="None">No Decoration (Just Dining)</option>
                      <option value="Standard Birthday">Standard Balloon Setup (₹499)</option>
                      <option value="Romantic Rose">Romantic Candle & Rose Setup (₹799)</option>
                      <option value="Luxury Fairy">Luxury Flowers & Fairy Lights Suite (₹1499)</option>
                    </select>
                  </div>

                  {/* Submit button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-on-tertiary-container text-white py-3.5 rounded-full font-montserrat text-xs font-bold tracking-widest hover:bg-accent-pink shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        "SUBMIT RESERVATION"
                      )}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              // Success confirmation state
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-500 mb-6 shadow-inner animate-bounce">
                  <span className="material-symbols-outlined text-[36px]">check_circle</span>
                </div>

                <h4 className="font-playfair text-2xl md:text-3xl font-bold text-primary mb-3">
                  Reservation Received!
                </h4>
                <p className="font-inter text-sm text-body-text max-w-xs mx-auto mb-8 leading-relaxed">
                  Thank you, <strong className="text-primary">{formData.name}</strong>. We have received your request for a <strong className="text-accent-pink">{formData.seating}</strong> on <strong className="text-primary">{formData.date}</strong>. Our host will contact you shortly to confirm your booking.
                </p>

                <button
                  onClick={handleReset}
                  className="bg-primary text-white hover:bg-accent-pink font-montserrat text-xs font-bold tracking-widest py-3 px-8 rounded-full shadow-md transition-colors"
                >
                  CLOSE WINDOW
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
