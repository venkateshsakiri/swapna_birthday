import { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import StarField from "./StarField";
import Sparkles from "./Sparkles";
import Fireworks from "./Fireworks";

const Hero = ({ name }: { name: string }) => {
  useEffect(() => {
    // Initial celebratory burst on load
    const fire = (delay: number, opts: confetti.Options) => {
      setTimeout(() => {
        confetti({
          ...opts,
          colors: ["#f5c4a4", "#e8a5b8", "#c8a8e0", "#ffd6a5", "#fff0c8"],
        });
      }, delay);
    };

    fire(300, { particleCount: 80, spread: 70, origin: { x: 0.2, y: 0.6 }, startVelocity: 45 });
    fire(600, { particleCount: 80, spread: 70, origin: { x: 0.8, y: 0.6 }, startVelocity: 45 });
    fire(900, { particleCount: 120, spread: 100, origin: { x: 0.5, y: 0.5 }, startVelocity: 55 });
    fire(1400, { particleCount: 60, spread: 120, origin: { x: 0.5, y: 0.3 }, startVelocity: 35, scalar: 1.2 });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden night-bg px-4">
      <StarField />
      {/* Subtle continuous fireworks — kept to the edges so the title stays clear */}
      <Fireworks intensity={0.5} avoidCenter />
      <Sparkles count={50} />

      {/* Glow orbs */}
      <motion.div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "var(--gradient-glow)" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(340 70% 70% / 0.3), transparent 70%)" }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <div className="relative z-10 text-center max-w-5xl">
        <motion.p
          className="font-script text-3xl sm:text-4xl text-accent mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
         ✨ For my beloved wife ✨
        </motion.p>

        <motion.h1
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light relative text-gradient glow-text leading-[1.1] mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          Happy Birthday<br />
          <span className="italic font-medium">{name}</span>
          {/* Same text drawn only as a stronger glow that fades in and out (see .glow-pulse-overlay) */}
          <span aria-hidden="true" className="glow-pulse-overlay">
            Happy Birthday<br />
            <span className="italic font-medium">{name}</span>
          </span>
        </motion.h1>

        <motion.div
          className="h-px w-32 mx-auto mb-8"
          style={{ background: "var(--gradient-rose-gold)" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
        />

        <motion.p
          className="font-display italic text-xl sm:text-2xl md:text-3xl text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          To the best wife a heart could ever ask for
        </motion.p>

        <motion.div
          className="mt-20 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground/70">Scroll</span>
          <motion.div
            className="w-px h-16 bg-gradient-to-b from-primary to-transparent"
            animate={{ scaleY: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
