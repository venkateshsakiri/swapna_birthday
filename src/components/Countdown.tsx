import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StarField from "./StarField";
import Sparkles from "./Sparkles";

interface CountdownProps {
  targetDate: Date;
  onComplete: () => void;
}

const calc = (target: Date) => {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
};

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="relative glass-card rounded-2xl px-4 py-5 sm:px-8 sm:py-7 min-w-[80px] sm:min-w-[120px]">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <AnimatePresence mode="popLayout">
        <motion.div
          key={value}
          initial={{ y: -30, opacity: 0, rotateX: -90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: 30, opacity: 0, rotateX: 90 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="font-display text-5xl sm:text-7xl font-light text-gradient glow-text tabular-nums"
        >
          {String(value).padStart(2, "0")}
        </motion.div>
      </AnimatePresence>
    </div>
    <span className="mt-3 text-xs sm:text-sm uppercase tracking-[0.3em] text-muted-foreground font-light">
      {label}
    </span>
  </div>
);

const Countdown = ({ targetDate, onComplete }: CountdownProps) => {
  const [time, setTime] = useState(calc(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      const t = calc(targetDate);
      setTime(t);
      if (t.done) {
        clearInterval(interval);
        setTimeout(onComplete, 1500);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate, onComplete]);

  return (
    <motion.div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden night-bg px-4"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      <StarField />
      <Sparkles count={40} />

      {/* Floating glow orb */}
      <motion.div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "var(--gradient-glow)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <p className="font-script text-2xl sm:text-3xl text-accent mb-4">
            ✦ A moment is approaching ✦
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-light text-gradient glow-text mb-6 animate-glow-pulse leading-tight">
            Something Special<br />is Coming...
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground font-light tracking-wide mb-12 sm:mb-16 max-w-md mx-auto">
            A surprise is waiting just for you <span className="text-accent">❤</span>
          </p>
        </motion.div>

        <motion.div
          className="flex justify-center gap-2 sm:gap-5 flex-wrap"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <TimeUnit value={time.days} label="Days" />
          <TimeUnit value={time.hours} label="Hours" />
          <TimeUnit value={time.minutes} label="Minutes" />
          <TimeUnit value={time.seconds} label="Seconds" />
        </motion.div>

        <motion.p
          className="mt-16 text-sm text-muted-foreground/60 font-light tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          July 26 · Midnight
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Countdown;
