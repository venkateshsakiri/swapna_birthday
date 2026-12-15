import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const message = `On your special day, I just want you to know how grateful I am to have you as my wife, my partner and my best friend. You make every ordinary day feel like home. You bring so much warmth, laughter and love into our life, and I count myself the luckiest person to share it with you. Thank you for your patience, your kindness, and for believing in me even when I forget to believe in myself. May this year ahead bring you joy, peace and every wonderful thing your heart hopes for. I love you more than words can say. Happy Birthday, Swapna. Today, and every day, is all about you. ✨`;

const SpecialMessage = () => {
  const [text, setText] = useState("");
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setText(message.slice(0, i));
      if (i >= message.length) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [started]);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 px-4 night-bg overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full" style={{ background: "var(--gradient-glow)", opacity: 0.5 }} />
      </div>

      <div className="max-w-3xl mx-auto relative">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl text-accent mb-3">A note for you</p>
          <h2 className="font-display text-4xl sm:text-5xl text-gradient glow-text">
           From My Heart to Yours
          </h2>
        </motion.div>

        <motion.div
          className="glass-card rounded-3xl p-8 sm:p-12 md:p-16 relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="absolute -top-3 -left-3 text-7xl font-display text-primary/40 leading-none">"</div>
          <div className="absolute -bottom-12 -right-3 text-7xl font-display text-primary/40 leading-none">"</div>

          <p className="font-display text-xl sm:text-2xl md:text-3xl text-foreground/90 leading-relaxed font-light italic min-h-[300px]">
            {text}
            {started && text.length < message.length && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="inline-block w-0.5 h-7 bg-primary ml-1 align-middle"
              />
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialMessage;
