import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { distributeIntoColumns, PHOTO_THUMBS, PHOTOS } from "@/lib/photos";

// Column counts match Tailwind's md (768px) and lg (1024px) breakpoints.
const getColumnCount = () =>
  window.matchMedia("(min-width: 1024px)").matches ? 4 : window.matchMedia("(min-width: 768px)").matches ? 3 : 2;

const useColumnCount = () => {
  const [columnCount, setColumnCount] = useState(getColumnCount);
  useEffect(() => {
    const update = () => setColumnCount(getColumnCount());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return columnCount;
};

const Gallery = () => {
  const [active, setActive] = useState<string | null>(null);
  const columns = distributeIntoColumns(PHOTOS, useColumnCount());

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

        {/*
          Separate flex columns let each frame follow its photo's own shape, so nothing is cropped.
          CSS multi-column layout is avoided: iOS Safari does not report photos in later
          columns as visible, so their fade-in never ran and left empty frames.
        */}
        <div className="flex items-start gap-4">
          {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="flex min-w-0 flex-1 flex-col gap-4">
          {column.map(({ src, index: i }) => (
            <motion.div
              key={src}
              className="relative overflow-hidden rounded-2xl glass-card [backdrop-filter:none] [-webkit-backdrop-filter:none] cursor-pointer group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              // Stagger across each row only, so photos further down do not wait for earlier ones.
              transition={{ duration: 0.6, delay: columnIndex * 0.08 }}
              whileHover={{ y: -8 }}
              onClick={() => setActive(src)}
            >
              <img
                src={PHOTO_THUMBS[i]}
                alt={`Memory ${i + 1}`}
                loading="lazy"
                className="block w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 group-hover:ring-primary/40 transition-all duration-500 rounded-2xl" />
            </motion.div>
          ))}
          </div>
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
