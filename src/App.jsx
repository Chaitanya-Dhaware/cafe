import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import BentoBliss from "./components/BentoBliss";
import BirthdaySection from "./components/BirthdaySection";
import PrivateCabins from "./components/PrivateCabins";
import SignatureDishes from "./components/SignatureDishes";
import InteractiveMenu from "./components/InteractiveMenu";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ReservationModal from "./components/ReservationModal";

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setActiveBottomTab(id);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  const handleOpenReservation = () => {
    setIsReservationOpen(true);
  };

  return (
    <div className="bg-surface text-primary min-h-screen relative font-inter selection:bg-accent-pink/30 selection:text-primary">
      {/* Top Header Navigation */}
      <Header onOpenReservation={handleOpenReservation} />

      {/* Pages & Layout Blocks */}
      <main>
        {/* Fullscreen Hero Banner */}
        <Hero onOpenReservation={handleOpenReservation} />

        {/* Narrative & stats overview */}
        <About />

        {/* Why choose us bento highlights */}
        <BentoBliss />

        {/* Alternating chef signature dishes showcase */}
        <SignatureDishes onOpenReservation={handleOpenReservation} />

        {/* Full interactive categorized menu with search */}
        <InteractiveMenu />

        {/* Special surprise birthday events planner */}
        <BirthdaySection onOpenReservation={handleOpenReservation} />

        {/* Soundproof romantic cabin showcase */}
        <PrivateCabins onOpenReservation={handleOpenReservation} />

        {/* Pinterest vibe photo grid & lightbox slider */}
        <Gallery />

        {/* Customer glass testinomials slider */}
        <Reviews />

        {/* Google maps, hours, address contact sheet */}
        <Contact onOpenReservation={handleOpenReservation} />
      </main>

      {/* Footer Area */}
      <Footer />

      {/* Reservation Dialog Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Sticky Floating Action Buttons */}
      <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-3 select-none">
        {/* Scroll To Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="bg-white border border-luxury-gold/30 text-primary w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Sticky Call Action Button */}
        <a
          href="tel:+919876543210"
          className="bg-luxury-gold text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-[20px]">call</span>
        </a>

        {/* Sticky WhatsApp Chat Button */}
        <a
          href="https://wa.me/919876543210?text=Hello%20Cafe%20O'Bliss,%20I'd%20like%20to%20reserve%20a%20private%20cabin."
          target="_blank"
          rel="noreferrer"
          className="bg-[#25D366] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform animate-pulse-glow"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.023-5.118-2.884-6.98-1.862-1.863-4.343-2.887-6.984-2.888-5.442 0-9.866 4.42-9.87 9.865-.001 1.748.47 3.454 1.365 4.981L1.93 21.085l5.247-1.378-.53-.314zm9.362-5.46c-.27-.135-1.605-.792-1.854-.882-.25-.09-.431-.135-.612.135-.18.27-.7 1.095-.857 1.278-.157.18-.315.202-.586.067-.27-.135-1.14-.42-2.17-1.34-.802-.715-1.343-1.6-1.5-1.872-.158-.27-.017-.417.118-.552.122-.122.27-.315.405-.472.135-.158.18-.27.27-.45.09-.18.045-.338-.022-.473-.068-.135-.612-1.474-.839-2.018-.22-.53-.443-.459-.612-.468-.158-.008-.339-.01-.52-.01-.18 0-.477.067-.726.337-.25.27-.954.933-.954 2.278 0 1.345.977 2.64 1.113 2.82 1.345 1.77 2.502 2.705 4.542 3.518.484.193.864.309 1.156.402.486.154.929.132 1.278.08.389-.058 1.605-.657 1.832-1.293.227-.637.227-1.183.159-1.297-.068-.113-.25-.18-.52-.315z" />
          </svg>
        </a>
      </div>

      {/* Navigation Bar (Bottom Navigation for Mobile Devices) */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-2 bg-primary dark:bg-primary-container z-50 shadow-[0_-4px_20px_rgba(255,79,135,0.15)] md:hidden">
        <a
          onClick={(e) => scrollToSection(e, "home")}
          className={`flex flex-col items-center justify-center p-3 transition-colors ${
            activeBottomTab === "home"
              ? "bg-luxury-gold text-primary rounded-full scale-110 -translate-y-2.5 shadow-lg"
              : "text-white/60 hover:text-white"
          }`}
          href="#home"
        >
          <span className="material-symbols-outlined text-[24px]">home</span>
        </a>
        <a
          onClick={(e) => scrollToSection(e, "menu")}
          className={`flex flex-col items-center justify-center p-3 transition-colors ${
            activeBottomTab === "menu"
              ? "bg-luxury-gold text-primary rounded-full scale-110 -translate-y-2.5 shadow-lg"
              : "text-white/60 hover:text-white"
          }`}
          href="#menu"
        >
          <span className="material-symbols-outlined text-[24px]">restaurant_menu</span>
        </a>
        <a
          onClick={(e) => {
            e.preventDefault();
            handleOpenReservation();
          }}
          className="flex flex-col items-center justify-center p-3 text-white/60 hover:text-white transition-colors"
          href="#reserve"
        >
          <span className="material-symbols-outlined text-[24px]">event_seat</span>
        </a>
        <a
          onClick={(e) => scrollToSection(e, "reviews")}
          className={`flex flex-col items-center justify-center p-3 transition-colors ${
            activeBottomTab === "reviews"
              ? "bg-luxury-gold text-primary rounded-full scale-110 -translate-y-2.5 shadow-lg"
              : "text-white/60 hover:text-white"
          }`}
          href="#reviews"
        >
          <span className="material-symbols-outlined text-[24px]">chat</span>
        </a>
      </nav>
    </div>
  );
}
