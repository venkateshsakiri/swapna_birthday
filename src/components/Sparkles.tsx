import { useMemo } from "react";

const Sparkles = ({ count = 30 }: { count?: number }) => {
  // Random positions and timings, fixed for the life of the component.
  const sparkles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 4,
        size: Math.random() * 3 + 2,
      })),
    [count],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute sparkle-float"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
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
        </div>
      ))}
    </div>
  );
};

export default Sparkles;
