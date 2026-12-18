import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PHOTO_THUMBS, repeatToFill, toFullSize } from "@/lib/photos";

// Each row needs enough photos to span a wide screen, or the loop would show a gap.
const MIN_PHOTOS_PER_ROW = 12;

// Split the small copies into 2 rows for opposite-direction scrolling
const half = Math.ceil(PHOTO_THUMBS.length / 2);
const ROW_A = repeatToFill(PHOTO_THUMBS.slice(0, half), MIN_PHOTOS_PER_ROW);
const ROW_B = repeatToFill(PHOTO_THUMBS.slice(half), MIN_PHOTOS_PER_ROW);

// Start loading the marquee photos this far before the section scrolls into view.
const PRELOAD_MARGIN = "800px 0px";

interface RowProps {
  items: string[];
  reverse?: boolean;
  duration?: number;
  onPick: (src: string) => void;
}

const Row = ({ items, reverse = false, duration = 60, onPick }: RowProps) => {
  // Duplicate the items so the loop is seamless
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2 group">
      <motion.div
        // Minimum heights match the photo frames, so the page does not shift when photos load.
        className="flex gap-4 w-max min-h-60 sm:min-h-72 md:min-h-80"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {loop.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onPick(toFullSize(src))}
            className="relative shrink-0 h-60 sm:h-72 md:h-80 rounded-2xl overflow-hidden glass-card [backdrop-filter:none] [-webkit-backdrop-filter:none] focus:outline-none focus:ring-2 focus:ring-primary/60"
          >
            <img
              src={src}
              alt="Friend memory"
              // Loaded eagerly once the section is near: frame widths come from the photos,
              // so loading one at a time would make the row jump.
              loading="eager"
              className="block h-full w-auto max-w-none transition-transform duration-700 hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
          </button>
        ))}
      </motion.div>
    </div>
  );
};

const PhotoMarquee = () => {
  const [active, setActive] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  // Photos load only when the visitor nears this section, so they do not slow the first page load.
  const [isNearView, setIsNearView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isNearView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsNearView(true);
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [isNearView]);

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32 night-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl text-accent mb-3">Every Moment, Every Smile</p>
          <h2 className="font-display text-4xl sm:text-6xl text-gradient glow-text">
            Fifty Reasons to Celebrate You
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A flowing river of memories — tap any photo to relive the moment.
          </p>
        </motion.div>
      </div>

      {/* Edge fades */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />

        <Row items={isNearView ? ROW_A : []} duration={70} onPick={setActive} />
        <Row items={isNearView ? ROW_B : []} reverse duration={80} onPick={setActive} />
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
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              src={active}
              alt="Memory"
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

export default PhotoMarquee;
