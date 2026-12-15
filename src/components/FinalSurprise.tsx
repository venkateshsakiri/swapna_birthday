import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift } from "lucide-react";

const FinalSurprise = () => {
  const [opened, setOpened] = useState(false);

  const handleClick = () => {
    setOpened(true);

    // Big fireworks finale
    const duration = 4000;
    const end = Date.now() + duration;
    const colors = ["#f5c4a4", "#e8a5b8", "#c8a8e0", "#ffd6a5", "#fff0c8", "#ff9eb5"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: 0.7 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    // Big bursts
    setTimeout(() => confetti({ particleCount: 200, spread: 160, origin: { y: 0.5 }, colors, startVelocity: 55 }), 200);
    setTimeout(() => confetti({ particleCount: 150, spread: 100, origin: { x: 0.3, y: 0.5 }, colors, startVelocity: 45 }), 600);
    setTimeout(() => confetti({ particleCount: 150, spread: 100, origin: { x: 0.7, y: 0.5 }, colors, startVelocity: 45 }), 900);
    setTimeout(() => confetti({ particleCount: 250, spread: 180, origin: { y: 0.4 }, colors, startVelocity: 65, scalar: 1.3 }), 1500);
  };

  return (
    <section className="relative py-32 px-4 night-bg overflow-hidden min-h-screen flex items-center">
      <div className="max-w-3xl mx-auto text-center w-full relative">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="font-script text-2xl text-accent mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                One more thing...
              </motion.div>
              <h2 className="font-display text-4xl sm:text-6xl text-gradient glow-text mb-12">
                A Little Surprise
              </h2>

              <motion.button
                onClick={handleClick}
                className="group relative inline-flex items-center gap-3 px-10 py-6 rounded-full font-display text-xl sm:text-2xl text-primary-foreground overflow-hidden"
                style={{ background: "var(--gradient-rose-gold)" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                animate={{
                  boxShadow: [
                    "0 0 30px hsl(var(--primary) / 0.5)",
                    "0 0 60px hsl(var(--primary) / 0.8), 0 0 100px hsl(var(--accent) / 0.5)",
                    "0 0 30px hsl(var(--primary) / 0.5)",
                  ],
                }}
                transition={{
                  boxShadow: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <Gift className="w-6 h-6" />
                Click for a Surprise
                <span className="text-2xl">🎁</span>
                <div className="absolute inset-0 bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <motion.div
                animate={{ rotate: [0, -8, 8, -8, 0] }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="text-7xl sm:text-8xl mb-8"
              >
                🎂
              </motion.div>
              <motion.p
                className="font-script text-3xl sm:text-4xl text-accent mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                With all my love & best wishes
              </motion.p>
              <motion.h2
                className="font-display text-3xl sm:text-5xl md:text-6xl text-gradient glow-text leading-tight italic"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                You deserve all the<br />happiness in the world.
              </motion.h2>
              <motion.p
                className="font-display text-2xl sm:text-3xl text-foreground/90 mt-8 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                Happy Birthday ✨
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FinalSurprise;
