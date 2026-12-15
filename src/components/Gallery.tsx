import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const photos = [
  "/images/ChatGPT Image Jun 4, 2026 at 11_03_51 PM.PNG",
  "/images/ChatGPT Image Jun 5, 2026 at 06_47_33 AM.PNG",
  "/images/ChatGPT Image Jun 5, 2026 at 07_49_32 AM.PNG",
  "/images/ChatGPT Image Jun 6, 2026 at 08_39_50 AM.PNG",
  "/images/file_00000000bb5c71f8adedd12c649073df.PNG",
  "/images/file_00000000cb9c72079eeb5347b9312eeb.PNG",
  "/images/file_00000000d1d8720896585ea84c97f89d.PNG",
  "/images/file_000000004bd47207a8bef59aa7d1b039.PNG",
  "/images/file_000000007d5071fb93d1e6c897201b50.PNG",
  "/images/file_0000000043387208951360a08670f755.PNG",
];

const Gallery = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative py-24 sm:py-32 px-4 night-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl text-accent mb-3">Captured Moments</p>
          <h2 className="font-display text-4xl sm:text-6xl text-gradient glow-text">
            Our Little Album
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden rounded-2xl glass-card cursor-pointer group ${
                i % 5 === 0 ? "md:col-span-2 md:row-span-2 aspect-square" : "aspect-square"
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              onClick={() => setActive(src)}
            >
              <img
                src={src}
                alt={`Memory ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 group-hover:ring-primary/40 transition-all duration-500 rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full glass-card flex items-center justify-center text-foreground hover:scale-110 transition-transform"
              onClick={() => setActive(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              src={active}
              alt="Preview"
              className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              style={{ boxShadow: "var(--shadow-glow)" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
