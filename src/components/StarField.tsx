import { useEffect, useRef } from "react";

// Glow blur in pixels, matching the original per-star canvas shadow.
const STAR_GLOW_BLUR = 8;

/**
 * Draws a large star with its glow into a small canvas once, at full opacity.
 * Redrawing canvas shadows for every star on every frame was very slow on phones;
 * copying a prepared image with the star's current opacity looks the same.
 */
const createStarSprite = (radius: number, hue: number) => {
  const half = Math.ceil(radius + STAR_GLOW_BLUR * 2);
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = half * 2;
  const spriteContext = sprite.getContext("2d");
  if (spriteContext) {
    spriteContext.fillStyle = hue === 0 ? "hsl(40, 100%, 95%)" : `hsl(${hue}, 90%, 80%)`;
    spriteContext.beginPath();
    spriteContext.arc(half, half, radius, 0, Math.PI * 2);
    spriteContext.fill();
    spriteContext.shadowBlur = STAR_GLOW_BLUR;
    spriteContext.shadowColor = `hsl(${hue || 40}, 90%, 80%)`;
    spriteContext.fill();
  }
  return { sprite, half };
};

const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    // The nebula glow never changes, so it is drawn once per resize instead of every frame.
    const nebula = document.createElement("canvas");
    const drawNebula = () => {
      nebula.width = canvas.width;
      nebula.height = canvas.height;
      const nebulaContext = nebula.getContext("2d");
      if (!nebulaContext) return;
      const grad = nebulaContext.createRadialGradient(
        canvas.width * 0.7, canvas.height * 0.3, 0,
        canvas.width * 0.7, canvas.height * 0.3, canvas.width * 0.5
      );
      grad.addColorStop(0, "hsla(280, 60%, 40%, 0.15)");
      grad.addColorStop(1, "transparent");
      nebulaContext.fillStyle = grad;
      nebulaContext.fillRect(0, 0, canvas.width, canvas.height);

      const grad2 = nebulaContext.createRadialGradient(
        canvas.width * 0.2, canvas.height * 0.7, 0,
        canvas.width * 0.2, canvas.height * 0.7, canvas.width * 0.4
      );
      grad2.addColorStop(0, "hsla(340, 60%, 40%, 0.12)");
      grad2.addColorStop(1, "transparent");
      nebulaContext.fillStyle = grad2;
      nebulaContext.fillRect(0, 0, canvas.width, canvas.height);
    };
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawNebula();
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
    const starSprites = stars.map((s) => (s.r > 1 ? createStarSprite(s.r, s.hue) : null));

    const shootingStars: { x: number; y: number; len: number; speed: number; opacity: number }[] = [];

    let shootTimer = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Galaxy nebula glow
      ctx.drawImage(nebula, 0, 0);

      stars.forEach((s, starIndex) => {
        s.a += s.tw;
        const opacity = (Math.sin(s.a) + 1) / 2;
        const starSprite = starSprites[starIndex];
        if (starSprite) {
          ctx.globalAlpha = opacity;
          ctx.drawImage(starSprite.sprite, s.x - starSprite.half, s.y - starSprite.half);
          ctx.globalAlpha = 1;
          return;
        }
        if (s.hue === 0) {
          ctx.fillStyle = `hsla(40, 100%, 95%, ${opacity})`;
        } else {
          ctx.fillStyle = `hsla(${s.hue}, 90%, 80%, ${opacity})`;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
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
    // Run only while the section holding the stars is on screen and the tab is visible.
    let running = false;
    let isOnScreen = true;
    const updateRunning = () => {
      const shouldRun = isOnScreen && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        animationId = requestAnimationFrame(draw);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(animationId);
      }
    };
    // The canvas is fixed to the screen, so watch its section to know when it has scrolled away.
    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      updateRunning();
    });
    observer.observe(canvas.parentElement ?? canvas);
    document.addEventListener("visibilitychange", updateRunning);
    updateRunning();

    return () => {
      running = false;
      cancelAnimationFrame(animationId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateRunning);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 pointer-events-none" />;
};

export default StarField;
