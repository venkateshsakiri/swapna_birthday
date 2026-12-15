import { motion } from "framer-motion";

const Sparkles = ({ count = 30 }: { count?: number }) => {
  const sparkles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 4,
    size: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        >
          <div
            className="rounded-full bg-primary-glow"
            style={{
              width: s.size,
              height: s.size,
              boxShadow: `0 0 ${s.size * 4}px hsl(var(--primary-glow))`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default Sparkles;
