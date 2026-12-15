import { useEffect, useRef } from "react";

const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      tw: Math.random() * 0.02 + 0.005,
      a: Math.random(),
      hue: Math.random() > 0.7 ? 30 : Math.random() > 0.5 ? 280 : 0,
    }));

    const shootingStars: { x: number; y: number; len: number; speed: number; opacity: number }[] = [];

    let shootTimer = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Galaxy nebula glow
      const grad = ctx.createRadialGradient(
        canvas.width * 0.7, canvas.height * 0.3, 0,
        canvas.width * 0.7, canvas.height * 0.3, canvas.width * 0.5
      );
      grad.addColorStop(0, "hsla(280, 60%, 40%, 0.15)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const grad2 = ctx.createRadialGradient(
        canvas.width * 0.2, canvas.height * 0.7, 0,
        canvas.width * 0.2, canvas.height * 0.7, canvas.width * 0.4
      );
      grad2.addColorStop(0, "hsla(340, 60%, 40%, 0.12)");
      grad2.addColorStop(1, "transparent");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((s) => {
        s.a += s.tw;
        const opacity = (Math.sin(s.a) + 1) / 2;
        if (s.hue === 0) {
          ctx.fillStyle = `hsla(40, 100%, 95%, ${opacity})`;
        } else {
          ctx.fillStyle = `hsla(${s.hue}, 90%, 80%, ${opacity})`;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = `hsla(${s.hue || 40}, 90%, 80%, ${opacity})`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      shootTimer++;
      if (shootTimer > 200 && Math.random() > 0.98) {
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.5,
          len: Math.random() * 80 + 60,
          speed: Math.random() * 8 + 6,
          opacity: 1,
        });
        shootTimer = 0;
      }

      shootingStars.forEach((s, i) => {
        const grd = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.4);
        grd.addColorStop(0, `hsla(40, 100%, 90%, ${s.opacity})`);
        grd.addColorStop(1, "transparent");
        ctx.strokeStyle = grd;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y + s.len * 0.4);
        ctx.stroke();
        s.x += s.speed;
        s.y += s.speed * 0.4;
        s.opacity -= 0.012;
        if (s.opacity <= 0) shootingStars.splice(i, 1);
      });

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 pointer-events-none" />;
};

export default StarField;
