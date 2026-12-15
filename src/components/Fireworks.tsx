import { useEffect, useRef } from "react";

/**
 * Subtle continuous canvas fireworks — decorative, sits behind content.
 * Tuned to NOT overpower foreground typography: small particles, low alpha,
 * bursts biased to the edges so the center stays clean for the title.
 */
const COLORS = [
  "#f5c4a4",
  "#e8a5b8",
  "#c8a8e0",
  "#ffd6a5",
  "#ff9eb5",
  "#a5d8ff",
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface FireworksProps {
  /** 0.3 = very subtle, 1 = normal, 2 = dense */
  intensity?: number;
  /** Avoid spawning bursts in the central horizontal band where text usually sits */
  avoidCenter?: boolean;
}

const Fireworks = ({ intensity = 0.5, avoidCenter = true }: FireworksProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = [];

    const burst = (x: number, y: number) => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const count = 18 + Math.floor(Math.random() * 14); // smaller bursts
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 0.6 + Math.random() * 1.6; // slower spread
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 50 + Math.random() * 30,
          color,
          size: 0.7 + Math.random() * 0.9, // tiny particles
        });
      }
    };

    const spawn = () => {
      // Fire 3–4 bursts each tick at different positions
      const count = 3 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        let x: number;
        if (avoidCenter) {
          const side = Math.random();
          if (side < 0.5) x = width * (0.04 + Math.random() * 0.22);
          else x = width * (0.74 + Math.random() * 0.22);
        } else {
          x = width * (0.08 + Math.random() * 0.84);
        }
        const y = height * (0.1 + Math.random() * 0.55);
        burst(x, y);
      }
    };

    const interval = window.setInterval(spawn, 2000);

    let raf = 0;
    const tick = () => {
      // Stronger fade -> shorter trails, less buildup
      ctx.fillStyle = "rgba(10, 10, 25, 0.32)";
      ctx.fillRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.vy += 0.03;
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = Math.max(0, 1 - p.life / p.maxLife) * 0.6; // capped opacity
        ctx.globalCompositeOperation = "lighter";
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life >= p.maxLife) particles.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    setTimeout(spawn, 200);

    return () => {
      window.removeEventListener("resize", resize);
      window.clearInterval(interval);
      cancelAnimationFrame(raf);
    };
  }, [intensity, avoidCenter]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      aria-hidden="true"
    />
  );
};

export default Fireworks;
