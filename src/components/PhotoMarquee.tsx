import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// All 47 photos from /public/images
const PHOTOS: string[] = [
  "ChatGPT Image Jun 4, 2026 at 10_47_43 PM.PNG",
  "ChatGPT Image Jun 4, 2026 at 11_02_54 PM.PNG",
  "ChatGPT Image Jun 4, 2026 at 11_03_17 PM.PNG",
  "ChatGPT Image Jun 4, 2026 at 11_03_32 PM.PNG",
  "ChatGPT Image Jun 4, 2026 at 11_03_51 PM.PNG",
  "ChatGPT Image Jun 5, 2026 at 06_47_33 AM.PNG",
  "ChatGPT Image Jun 5, 2026 at 07_03_04 AM.PNG",
  "ChatGPT Image Jun 5, 2026 at 07_49_32 AM.PNG",
  "ChatGPT Image Jun 6, 2026 at 08_39_50 AM.PNG",
  "IMG_20260527_225343.PNG",
  "Screenshot_20260531_172535.JPEG",
  "Screenshot_20260531_172807.JPEG",
  "Screenshot_20260531_174423.JPEG",
  // "Screenshot_20260531_174423[1].JPEG",
  "file_0000000005dc72088dc9879fcc4f2370.PNG",
  "file_000000000c40720881d673773e0a00b9.PNG",
  "file_000000002670720b8b1681c69e01bdf3.PNG",
  "file_00000000309c72088e2ade410f62db1c.PNG",
  "file_00000000333471fab5f1a59f6ba0f111.PNG",
  "file_00000000344071f89a1ab26e0fef6795.PNG",
  "file_000000003f5c71fa9b2a8cc641fdc297.PNG",
  "file_00000000415872088ee879fa5858b326.PNG",
  "file_0000000043387208951360a08670f755.PNG",
  "file_000000004bd47207a8bef59aa7d1b039.PNG",
  "file_000000004dac71f893ddbd0f1bef36d6.PNG",
  "file_0000000051687206bfea53ec3a1abbc7.PNG",
  "file_000000005a5c7209938a5c169745d6f1.PNG",
  "file_000000005e4471fa8f8a1114130eee96.PNG",
  "file_000000005fa07208b78fec9b59d013dd.PNG",
  "file_00000000607871fa848b242606429efa.PNG",
  "file_00000000741471fa83f6e76634ab3606.PNG",
  "file_00000000764c720983c71beed550d8de.PNG",
  "file_0000000076f4720882c23c46b28e1320.PNG",
  "file_000000007d5071fb93d1e6c897201b50.PNG",
  "file_000000007dc07206bf58a9269786b659.PNG",
  "file_000000009fac7209ae79c510a9d1bce6.PNG",
  "file_000000009fbc720bad9c2e2090b09052.PNG",
  "file_00000000bb5c71f8adedd12c649073df.PNG",
  "file_00000000c41c72098f340974aaf0f3bb.PNG",
  "file_00000000cb9c72079eeb5347b9312eeb.PNG",
  "file_00000000d1d8720896585ea84c97f89d.PNG",
  "file_00000000d3ac720b9d06cc0efeb70ade.PNG",
  "file_00000000de3c7209ae513d62b69b9063.PNG",
  "file_00000000dfcc72079284f683d83acc24.PNG",
  // "file_00000000e908720689396d6f85d8d55c (1).PNG",
  "file_00000000e908720689396d6f85d8d55c.PNG",
  "file_00000000f3f47209ac70db573d43d2d7.PNG",
].map((f) => `/images/${encodeURI(f)}`);

// Split into 2 rows for opposite-direction scrolling
const half = Math.ceil(PHOTOS.length / 2);
const ROW_A = PHOTOS.slice(0, half);
const ROW_B = PHOTOS.slice(half);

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
        className="flex gap-4 w-max"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {loop.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onPick(src)}
            className="relative shrink-0 w-44 sm:w-52 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden glass-card focus:outline-none focus:ring-2 focus:ring-primary/60"
          >
            <img
              src={src}
              alt="Friend memory"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 hover:scale-110"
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

  return (
    <section className="relative py-24 sm:py-32 night-bg overflow-hidden">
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

        <Row items={ROW_A} duration={70} onPick={setActive} />
        <Row items={ROW_B} reverse duration={80} onPick={setActive} />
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
