import React, { useState, useEffect } from "react";

export default function Header({ onOpenReservation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Menu", id: "menu" },
    { name: "Gallery", id: "gallery" },
    { name: "Birthday", id: "birthday" },
    { name: "Private Cabins", id: "cabins" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active link tracker
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 h-20 flex justify-between items-center px-6 md:px-12 transition-all duration-500 ${
          isScrolled
            ? "glass-navbar shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Left Section: Mobile Drawer Toggle & Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="md:hidden text-primary hover:scale-110 active:scale-95 transition-all p-1 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[28px]">menu</span>
          </button>
          
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="font-playfair text-[20px] md:text-[24px] font-bold tracking-[0.2em] text-primary select-none cursor-pointer"
          >
            CAFE O'BLISS
          </a>
        </div>

        {/* Center Section: Desktop Menu Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`font-montserrat text-xs uppercase tracking-widest font-semibold transition-all relative py-2 group ${
                activeSection === link.id
                  ? "text-accent-pink"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {link.name}
              <span
                className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-pink transition-transform duration-300 origin-center ${
                  activeSection === link.id
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              ></span>
            </a>
          ))}
        </nav>

        {/* Right Section: Reservation CTA Button */}
        <div>
          <button
            onClick={onOpenReservation}
            className="bg-on-tertiary-container text-white px-5 md:px-6 py-2.5 rounded-full font-montserrat text-xs font-semibold tracking-wider hover:scale-105 active:scale-95 hover:bg-accent-pink shadow-md hover:shadow-lg transition-all duration-300"
          >
            RESERVE
          </button>
        </div>
      </header>

      {/* Slide-in Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsDrawerOpen(false)}
      >
        <div
          className={`absolute left-0 top-0 h-full w-[280px] bg-background p-6 shadow-2xl transition-transform duration-300 flex flex-col justify-between ${
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex justify-between items-center mb-10">
              <span className="font-playfair text-[18px] font-bold tracking-widest text-primary">
                CAFE O'BLISS
              </span>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="text-primary hover:rotate-90 transition-transform duration-300"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`font-montserrat text-sm uppercase tracking-widest font-semibold flex items-center gap-3 transition-colors ${
                    activeSection === link.id
                      ? "text-accent-pink"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-accent-pink transition-transform ${
                      activeSection === link.id ? "scale-100" : "scale-0"
                    }`}
                  ></span>
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-luxury-gold/20 pt-6">
            <button
              onClick={() => {
                setIsDrawerOpen(false);
                onOpenReservation();
              }}
              className="w-full bg-on-tertiary-container text-white py-3 rounded-full font-montserrat text-xs font-semibold tracking-widest hover:bg-accent-pink transition-colors"
            >
              BOOK A CABIN
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
