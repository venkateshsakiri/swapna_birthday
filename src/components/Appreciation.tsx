import { motion } from "framer-motion";
import { Heart, Sun, Sparkles as SparkIcon, HandHeart } from "lucide-react";

const traits = [
  {
    icon: Heart,
    title: "Kindness",
    desc: "Your heart radiates warmth and compassion in everything you do.",
  },
  {
    icon: Sun,
    title: "Positivity",
    desc: "You light up every room with your beautiful, infectious energy.",
  },
  {
    icon: SparkIcon,
    title: "Strength",
    desc: "Quietly powerful, gracefully resilient — always rising, always shining.",
  },
  {
    icon: HandHeart,
    title: "Support",
    desc: "Always there, always caring — a true blessing to everyone around you.",
  },
];

const Appreciation = () => {
  return (
    <section className="relative py-24 sm:py-32 px-4 night-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl text-accent mb-3">What makes you, you</p>
          <h2 className="font-display text-4xl sm:text-6xl text-gradient glow-text">
            Everything I Admire in You
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {traits.map((t, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-3xl p-8 text-center group relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "var(--gradient-glass)" }} />

              <motion.div
                className="relative inline-flex w-20 h-20 rounded-full items-center justify-center mb-6 mx-auto"
                style={{ background: "var(--gradient-rose-gold)" }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 rounded-full animate-glow-pulse" style={{ boxShadow: "var(--shadow-soft-glow)" }} />
                <t.icon className="w-9 h-9 text-primary-foreground relative z-10" strokeWidth={1.5} />
              </motion.div>

              <h3 className="font-display text-2xl text-gradient mb-3">{t.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed text-sm">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Appreciation;
