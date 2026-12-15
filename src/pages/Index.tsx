import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Countdown from "@/components/Countdown";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import SpecialMessage from "@/components/SpecialMessage";
import Appreciation from "@/components/Appreciation";
import FinalSurprise from "@/components/FinalSurprise";
import PhotoMarquee from "@/components/PhotoMarquee";
import MusicToggle from "@/components/MusicToggle";
import Footer from "@/components/Footer";
import { THEME_ROTATION, ROTATION_INTERVAL_MS } from "@/lib/theme";

// 🎂 Customize the birthday recipient here
const BIRTHDAY_NAME = "Swapna 💕";
const TARGET_DATE = new Date(new Date().getFullYear(), 6, 26, 0, 0, 0); // July 26 (month is 0-indexed)
// If past, use next year
if (TARGET_DATE.getTime() < Date.now()) {
  TARGET_DATE.setFullYear(TARGET_DATE.getFullYear() + 1);
}

const Index = () => {
  // 🚧 DEV MODE: set to false to re-enable the countdown gate before launch
  const SHOW_CONTENT_PREVIEW = true;
  const [revealed, setRevealed] = useState(
    () => SHOW_CONTENT_PREVIEW || Date.now() >= TARGET_DATE.getTime()
  );

  useEffect(() => {
    document.title = revealed
      ? `Happy Birthday ${BIRTHDAY_NAME} ✨`
      : "Something Special is Coming...";
  }, [revealed]);

  // Auto-rotate the theme every ROTATION_INTERVAL_MS, starting with the first entry.
  useEffect(() => {
    const apply = (i: number) =>
      document.documentElement.setAttribute(
        "data-theme",
        THEME_ROTATION[i % THEME_ROTATION.length]
      );
    let idx = 0;
    apply(idx);
    const id = window.setInterval(() => {
      idx = (idx + 1) % THEME_ROTATION.length;
      apply(idx);
    }, ROTATION_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main className="relative">
      <AnimatePresence mode="wait">
        {!revealed ? (
          <Countdown
            key="countdown"
            targetDate={TARGET_DATE}
            onComplete={() => setRevealed(true)}
          />
        ) : (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            
            <MusicToggle />
            <Hero name={BIRTHDAY_NAME} />
            <Timeline />
            <Gallery />
            <SpecialMessage />
            <Appreciation />
            <PhotoMarquee />
            <FinalSurprise />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Index;
