import React from "react";

export default function Footer() {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="w-full pt-16 pb-32 bg-primary border-t border-luxury-gold/20 flex flex-col items-center text-center px-6 text-white/80 select-none">
      {/* Brand Logo */}
      <h2 className="font-playfair text-[24px] md:text-[32px] font-bold text-luxury-gold mb-6 tracking-[0.25em]">
        CAFE O'BLISS
      </h2>

      {/* Narrative */}
      <p className="font-inter text-xs sm:text-sm text-white/50 max-w-sm mx-auto mb-8 leading-relaxed">
        Nagpur's premium cozy destination for romantic dining cabins, beautiful celebration decorations, and delicious fast bites.
      </p>

      {/* Footer Navigation Grid */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-10 max-w-xl">
        {["home", "about", "menu", "gallery", "birthday", "cabins", "reviews", "contact"].map((id) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => handleScrollTo(e, id)}
            className="font-montserrat text-[10px] font-bold uppercase tracking-wider hover:text-accent-pink transition-colors"
          >
            {id === "cabins" ? "Private Cabins" : id}
          </a>
        ))}
      </div>

      {/* Legal & Social Links */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <a className="font-caption text-[11px] text-white/40 hover:text-luxury-gold transition-colors underline" href="#">
          PRIVACY POLICY
        </a>
        <span className="text-white/20 select-none">|</span>
        <a className="font-caption text-[11px] text-white/40 hover:text-luxury-gold transition-colors underline" href="#">
          TERMS OF SERVICE
        </a>
        <span className="text-white/20 select-none">|</span>
        <a className="font-caption text-[11px] text-white/40 hover:text-luxury-gold transition-colors underline" href="#">
          CAREERS
        </a>
      </div>

      {/* Social Icons Placeholder */}
      <div className="flex gap-6 mb-8 text-white/60">
        <a href="#" className="hover:text-accent-pink transition-colors">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>
        <a href="#" className="hover:text-accent-pink transition-colors">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
          </svg>
        </a>
        <a href="#" className="hover:text-accent-pink transition-colors">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M23.498 6.163gC23.22 4.974 22.28 4.037 21.09 3.76 19.24 3.32 12 3.32 12 3.32s-7.24 0-9.09.44c-1.19.277-2.13 1.214-2.408 2.403C.072 8.013.072 12 .072 12s0 3.987.43 5.837c.278 1.19 1.218 2.127 2.408 2.403 1.85.44 9.09.44 9.09.44s7.24 0 9.09-.44c1.19-.276 2.13-1.213 2.408-2.403.43-1.85.43-5.837.43-5.837s0-3.987-.43-5.837zm-14.408 9.38v-7.08l6.19 3.54-6.19 3.54z" />
          </svg>
        </a>
      </div>

      {/* Copyright Notice */}
      <p className="font-caption text-[10px] text-white/30 uppercase tracking-[0.2em]">
        © 2026 CAFE O'BLISS. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}
