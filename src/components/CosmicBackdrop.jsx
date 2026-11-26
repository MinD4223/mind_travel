import { useEffect, useRef } from "react";

function createRng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildCosmicBackdrop(bgCanvas, bgCtx, w, h) {
  bgCanvas.width = w;
  bgCanvas.height = h;
  const rng = createRng(42026);

  const baseGrad = bgCtx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, "#01030a");
  baseGrad.addColorStop(0.5, "#030918");
  baseGrad.addColorStop(1, "#01040c");
  bgCtx.fillStyle = baseGrad;
  bgCtx.fillRect(0, 0, w, h);

  const bandAngle = Math.atan2(-h * 0.78, w * 0.92);
  const bandLen = Math.hypot(w, h);

  bgCtx.save();
  bgCtx.translate(w * 0.5, h * 0.54);
  bgCtx.rotate(bandAngle);

  const outerBand = bgCtx.createLinearGradient(0, -h * 0.42, 0, h * 0.42);
  outerBand.addColorStop(0, "rgba(2, 6, 23, 0)");
  outerBand.addColorStop(0.32, "rgba(29, 78, 216, 0.14)");
  outerBand.addColorStop(0.5, "rgba(56, 189, 248, 0.22)");
  outerBand.addColorStop(0.68, "rgba(30, 64, 175, 0.14)");
  outerBand.addColorStop(1, "rgba(2, 6, 23, 0)");
  bgCtx.fillStyle = outerBand;
  bgCtx.fillRect(-bandLen * 0.65, -h * 0.42, bandLen * 1.3, h * 0.84);

  for (let i = 0; i < 150; i++) {
    const t = rng() * 1.15 - 0.575;
    const x = t * bandLen;
    const spreadY = (rng() - 0.5) * h * 0.28 * (1 - Math.abs(t) * 0.35);
    const rx = 50 + rng() * 190;
    const ry = 22 + rng() * 85;

    bgCtx.save();
    bgCtx.translate(x, spreadY);
    bgCtx.scale(1, ry / rx);
    const g = bgCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
    const isCyan = rng() > 0.45;
    const alpha = 0.03 + rng() * 0.085;
    g.addColorStop(0, isCyan ? `rgba(125, 211, 252, ${alpha})` : `rgba(59, 130, 246, ${alpha})`);
    g.addColorStop(0.45, `rgba(14, 116, 204, ${(alpha * 0.55).toFixed(3)})`);
    g.addColorStop(1, "rgba(2, 6, 23, 0)");
    bgCtx.fillStyle = g;
    bgCtx.beginPath();
    bgCtx.arc(0, 0, rx, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  for (let i = 0; i < 55; i++) {
    const x = (rng() - 0.5) * bandLen * 1.05;
    const y = (rng() - 0.5) * h * 0.12;
    const rx = 45 + rng() * 130;
    const ry = 10 + rng() * 30;
    bgCtx.save();
    bgCtx.translate(x, y);
    bgCtx.scale(1, ry / rx);
    const dust = bgCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
    dust.addColorStop(0, "rgba(1, 3, 10, 0.46)");
    dust.addColorStop(0.6, "rgba(1, 4, 12, 0.2)");
    dust.addColorStop(1, "rgba(1, 4, 12, 0)");
    bgCtx.fillStyle = dust;
    bgCtx.beginPath();
    bgCtx.arc(0, 0, rx, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  for (let i = 0; i < 1200; i++) {
    const x = (rng() - 0.5) * bandLen * 1.1;
    const gauss = (rng() + rng() + rng()) / 3 - 0.5;
    const y = gauss * h * 0.52;
    const r = rng() * 1.05 + 0.25;
    const alpha = 0.15 + rng() * 0.65;
    bgCtx.fillStyle = rng() > 0.3 ? `rgba(186, 230, 253, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
    bgCtx.beginPath();
    bgCtx.arc(x, y, r, 0, Math.PI * 2);
    bgCtx.fill();
  }
  bgCtx.restore();

  const moonX = w * 0.345;
  const moonY = h * 0.245;
  const moonR = Math.max(15, Math.min(24, w * 0.017));

  const moonHalo = bgCtx.createRadialGradient(
    moonX + moonR * 0.25,
    moonY - moonR * 0.2,
    moonR * 0.4,
    moonX,
    moonY,
    moonR * 2.2
  );
  moonHalo.addColorStop(0, "rgba(147, 197, 253, 0.18)");
  moonHalo.addColorStop(1, "rgba(2, 6, 23, 0)");
  bgCtx.fillStyle = moonHalo;
  bgCtx.beginPath();
  bgCtx.arc(moonX, moonY, moonR * 2.2, 0, Math.PI * 2);
  bgCtx.fill();

  bgCtx.save();
  bgCtx.beginPath();
  bgCtx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
  bgCtx.clip();
  const moonLit = bgCtx.createRadialGradient(
    moonX + moonR * 0.58,
    moonY - moonR * 0.45,
    moonR * 0.1,
    moonX - moonR * 0.15,
    moonY + moonR * 0.15,
    moonR * 1.35
  );
  moonLit.addColorStop(0, "#dbeafe");
  moonLit.addColorStop(0.28, "#60a5fa");
  moonLit.addColorStop(0.55, "#1e293b");
  moonLit.addColorStop(1, "#030712");
  bgCtx.fillStyle = moonLit;
  bgCtx.fillRect(moonX - moonR, moonY - moonR, moonR * 2, moonR * 2);
  bgCtx.restore();
}

export default function CosmicBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const bgCanvas = document.createElement("canvas");
    const bgCtx = bgCanvas.getContext("2d");
    const stars = [];
    const flareStars = [];
    let rafId = 0;

    function drawCrossFlare(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);

      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.8);
      g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      g.addColorStop(0.25, `rgba(125, 211, 252, ${(alpha * 0.7).toFixed(3)})`);
      g.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(224, 242, 254, ${(alpha * 0.9).toFixed(3)})`;
      for (let rot = 0; rot < 2; rot++) {
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.quadraticCurveTo(0, -1.6, size, 0);
        ctx.quadraticCurveTo(0, 1.6, -size, 0);
        ctx.fill();
        ctx.rotate(Math.PI / 2);
      }
      ctx.restore();
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildCosmicBackdrop(bgCanvas, bgCtx, w, h);

      stars.length = 0;
      const count = Math.min(180, Math.floor((w * h) / 8500));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.45 + 0.35,
          alpha: Math.random() * 0.65 + 0.25,
          speed: Math.random() * 0.02 + 0.008,
          phase: Math.random() * Math.PI * 2
        });
      }

      const flareCoords = [
        [0.14, 0.14, 14],
        [0.24, 0.37, 11],
        [0.37, 0.85, 16],
        [0.48, 0.42, 12],
        [0.64, 0.11, 13],
        [0.88, 0.91, 18],
        [0.92, 0.24, 14],
        [0.09, 0.72, 13]
      ];
      flareStars.length = 0;
      for (const [fx, fy, size] of flareCoords) {
        flareStars.push({
          x: w * fx,
          y: h * fy,
          size,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    let tick = 0;
    function render() {
      tick += 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.drawImage(bgCanvas, 0, 0, w, h);

      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(tick * s.speed + s.phase);
        ctx.fillStyle = `rgba(219, 234, 254, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const f of flareStars) {
        const shimmer = 0.65 + 0.35 * Math.sin(tick * 0.025 + f.phase);
        drawCrossFlare(f.x, f.y, f.size * (0.85 + 0.15 * shimmer), shimmer);
      }

      rafId = requestAnimationFrame(render);
    }

    resize();
    window.addEventListener("resize", resize);
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas id="starfield-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="ambient-glow ambient-glow--top" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--globe" aria-hidden="true" />
    </>
  );
}
