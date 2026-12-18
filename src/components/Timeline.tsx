import { motion } from "framer-motion";
import { getPhoto } from "@/lib/photos";

// Each entry highlights something beautiful about Swapna herself.
// Photos are assigned in order from src/lib/photos.ts.
const memories = [
  {
    title: "Her Smile",
    caption: "The brightest light",
    description:
      "A smile that can turn any heavy day soft — the kind that quietly tells you everything is going to be okay.",
  },
  {
    title: "Her Laughter",
    caption: "Joy in motion",
    description:
      "That contagious laugh that fills every room — full of warmth, life, and the kind of joy that stays with you.",
  },
  {
    title: "Her Grace",
    caption: "Effortlessly elegant",
    description:
      "Calm, poised, and graceful in every step — carrying herself with a quiet strength that always shines through.",
  },
  {
    title: "Her Heart",
    caption: "Pure and kind",
    description:
      "A heart full of love for her family, her friends and everyone she holds dear — giving endlessly and never asking for anything in return.",
  },
  {
    title: "Her Today",
    caption: "On her special day",
    description:
      "And here she is — a year wiser, a year brighter, and the wonderful soul we are all so lucky to know.",
  },
];

const Timeline = () => {
  return (
    <section className="relative py-24 sm:py-32 px-4 night-bg overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl text-accent mb-3">All About Her</p>
          <h2 className="font-display text-4xl sm:text-6xl text-gradient glow-text">
            The Beautiful Things About You
          </h2>
        </motion.div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent md:-translate-x-1/2" />

          {memories.map((m, i) => (
            <motion.div
              key={i}
              className={`relative mb-16 md:mb-24 flex flex-col md:flex-row items-center gap-8 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full md:-translate-x-1/2 -translate-y-2 md:translate-y-0">
                <div className="absolute inset-0 rounded-full bg-primary animate-glow-pulse" style={{ boxShadow: "0 0 20px hsl(var(--primary))" }} />
              </div>

              {/* Image */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                <motion.div
                  className="relative rounded-2xl overflow-hidden glass-card [backdrop-filter:none] [-webkit-backdrop-filter:none] group"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={getPhoto(i)}
                    alt={m.title}
                    loading="lazy"
                    className="block w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                </motion.div>
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                <p className="font-script text-xl text-accent mb-2">{m.caption}</p>
                <h3 className="font-display text-3xl sm:text-4xl text-gradient mb-4">{m.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-light">{m.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
