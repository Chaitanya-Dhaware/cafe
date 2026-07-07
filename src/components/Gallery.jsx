import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const images = [
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA63tbhO9TvMxtJopvOR62_LudTNF_P8UIh4ONhzNBiIt1WIMk9nitInRGSLbn8bm97aDFD07sqdp4zr5_AYbjSTh2eP5NHQg34x7HwtPPg5ASAWg6i6XbcifooQX6nPx2uuacu5_lOtUf7bB3HDQnKqC5cU4kqB2p7sih9c1k4cUvuFagFilx803Q5Sudf1FoRsA4Lu8N8CrMhNBC0vCC6iJzRMkslRDYrXp3QMjilRrJNJacm0ojh1xUDxLcCsT0PkA",
      title: "Neon Mirror Vibe",
      subtitle: "Instagram Spot"
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYkfFOBfuYXLzjyhPyjjIuY7u-FZWzmPZDN8puEJT84BwT8XbByXRwFKRcrIjyQhl9ITHNa7G2J0_EsC0GWjt3iCZUbQmZYgTlz9NwswxoPN1FRVoy5IS9C9IExwSD3hIMFNPKExhycX1Tsod-n3uFbIE1kjBHESwaX3Ite0zYu4_v79wJEQzQkk4hRCkI3CnsR-pZR9F-IjrcVnraGPlJOw54RZcgOG7DLWPQKK4hFqI2gMs3O9K6Wr1GmOyHHaUQzA",
      title: "Coszy Swings Seating",
      subtitle: "Relaxing Ambience"
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhIG3L4uGYOivUYuIX5zHGmq37UVLbeJTJDcMw15suCfIPRExy7Ds_FAQFT-nc733itjC-onmaCqezPmKgsy3guYmM6QCeRxLRwL6ptK9jnpo_jsBAYC1qPBDX7NZmmEgn5IRzeCHEYPfNN7mFxvAhJVUcJBPAdYyNp5bS895OsRxtfdvL-7QpesEYn0L795xNQan1KvRo_nDl-MDOdzaSjHZEDtx_PirKSkxPN9378W5k5ozHKPGpr7zqg-x5mxcfSg",
      title: "Birthday Decoration Setup",
      subtitle: "Special Celebrations"
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBT3dvUkX514lLEe50pNvme1cWTmey7m-OmaGpzT-J0sh841-GnrjjAhtIGZh7F_LtGuBYJNDZ3BfDT11vjzYZ1WnTEjmYtpMyhEOaKPr1iduAzNoFZYhYmd_oJowfNQaYAc7q67OAzxs6rx6VS_urOY5qRsqIT8pd8aXZEpNlblALssk5YvuFkHWaGScluOW64c73-Uw0OU9Y3CDCUUns5w6ypW2mvgvSbdM9FBx3PZKCWWePilervNRhm5pxo5ymLeg",
      title: "Sipping Bliss Mocktails",
      subtitle: "Signature Beverages"
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8LEP01EgMB5oclazcV98LGXGQAe7g_drhvhyAsoebgMtmXSY4mELxMeFnzJ8njxhZnkBukvjBmgkbAyotzw4jfsTjFmt3wk2bmOzzZW0Ma2DMnALB4zyJ2K5eg47hMq6it0W5SPp6g6zSw6qc3jM25L8JeMbLcojCUE9QhVeLopFXJhXT2v0bCsr_HZP3NPK8UA7wt8-g4D-3tPxfcqNk999WjWlRvT-R_pyexO6rKLnpUuH0-0RsHDRkg30UX2TmUQ",
      title: "Obliss Special Platters",
      subtitle: "Craft Fast Food"
    },
    {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-tKbQB28VTAHOBe7hpM4jxuvRZ1ikdoNzRXSuj9y4361F7AW_hnRGED_QOqsLDt0BCaQHfaAbE0xUmQax2GnDIFHUpdL8BeXhTZ0FRMgUnbc1idKqQUSJP5TxlX3aiMSI0HUYdVze7-fa8mfwfopdJJvSluvfXyu9DE76oJDbFhHnIaApMt_ebrL8xU_eyXUbx77pGVs1fj0zQeuJBySf7q2f7-Hoi6fuoCe8w3tDuzTGkmqRQwuTTL0bCK0ysJgR-w",
      title: "Moments of Togetherness",
      subtitle: "Happy Customer Smiles"
    }
  ];

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="py-20 md:py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Background soft decoration */}
      <div className="absolute top-10 left-0 w-[400px] h-[400px] bg-secondary-container/20 blur-[100px] rounded-full pointer-events-none -ml-40"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-montserrat text-xs font-semibold text-accent-pink tracking-[0.3em] uppercase block mb-3">
            Bliss Gallery
          </span>
          <h4 className="font-playfair text-[32px] md:text-[48px] font-bold text-primary">
            Vibe & Aesthetics Gallery
          </h4>
          <p className="font-inter text-sm md:text-base text-secondary max-w-xl mx-auto mt-4">
            A sneak peek into Nagpur's most aesthetic spots, beautiful decoration details, cozy cabins, and delicious creations.
          </p>
        </motion.div>

        {/* Pinterest style masonry layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedIdx(idx)}
              className="break-inside-avoid relative rounded-2xl overflow-hidden shadow-md border border-luxury-gold/10 group cursor-zoom-in"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Blur-reveal content card */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                <span className="font-montserrat text-[10px] text-luxury-gold font-semibold uppercase tracking-widest mb-1.5 block">
                  {img.subtitle}
                </span>
                <h5 className="font-playfair text-lg font-bold text-white leading-tight">
                  {img.title}
                </h5>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors p-2"
            >
              <span className="material-symbols-outlined text-[32px]">close</span>
            </button>

            {/* Nav controls */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all active:scale-90"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all active:scale-90"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>

            {/* Large Image Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={images[selectedIdx].url}
                alt={images[selectedIdx].title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-white/10"
              />
              <div className="text-center text-white mt-4 select-none">
                <span className="font-montserrat text-[10px] text-luxury-gold uppercase tracking-[0.25em] font-semibold">
                  {images[selectedIdx].subtitle}
                </span>
                <h6 className="font-playfair text-xl font-bold mt-1 text-white">
                  {images[selectedIdx].title}
                </h6>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
