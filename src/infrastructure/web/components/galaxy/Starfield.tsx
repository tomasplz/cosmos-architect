"use client";

import { useEffect, useRef } from "react";
import { loadCelestialSettings, CELESTIAL_UNLOCKS, type CelestialKind } from "@/infrastructure/web/lib/celestial-unlocks";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  hue: number;
  twinklePhase: number;
  twinkleSpeed: number;
  kind: CelestialKind;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tailLength: number;
  opacity: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  progress: number;
  lifetime: number;
  opacity: number;
}

const MAX_STARS = 220;
const SPAWN_RATE = 0.5;

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;

    let running = true;
    let w = 0;
    let h = 0;

    function resize() {
      if (!canvas) return;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    }
    resize();
    window.addEventListener("resize", resize);

    const stars: Star[] = [];
    const comets: Comet[] = [];
    const shootingStars: ShootingStar[] = [];
    const mouse = { x: w / 2, y: h / 2 };
    const targetMouse = { x: w / 2, y: h / 2 };
    let spawnAccumulator = 0;

    const settings = loadCelestialSettings();

    function getEnabledKinds(): CelestialKind[] {
      return CELESTIAL_UNLOCKS
        .filter((u) => settings.has(u.kind))
        .map((u) => u.kind);
    }

    function spawnStar(): void {
      const enabledKinds = getEnabledKinds();
      const totalWeight = CELESTIAL_UNLOCKS
        .filter((u) => enabledKinds.includes(u.kind))
        .reduce((sum, u) => sum + u.spawnWeight, 0);

      let rand = Math.random() * totalWeight;
      let kind: CelestialKind = "star";

      for (const unlock of CELESTIAL_UNLOCKS) {
        if (!enabledKinds.includes(unlock.kind)) continue;
        rand -= unlock.spawnWeight;
        if (rand <= 0) {
          kind = unlock.kind;
          break;
        }
      }

      const edge = Math.floor(Math.random() * 4);
      let x: number, y: number;
      const margin = 20;

      switch (edge) {
        case 0: x = Math.random() * w; y = -margin; break;
        case 1: x = w + margin; y = Math.random() * h; break;
        case 2: x = Math.random() * w; y = h + margin; break;
        default: x = -margin; y = Math.random() * h; break;
      }

      const centerX = w / 2 + (Math.random() - 0.5) * w * 0.6;
      const centerY = h / 2 + (Math.random() - 0.5) * h * 0.6;
      const angle = Math.atan2(centerY - y, centerX - x);

      let speed: number;
      let r: number;
      let hue: number;

      switch (kind) {
        case "sun":
          speed = 0.04 + Math.random() * 0.12;
          r = 2.5 + Math.random() * 4;
          hue = 40 + Math.random() * 20;
          break;
        case "tesla_roadster":
          speed = 0.3 + Math.random() * 0.4;
          r = 1.5;
          hue = 0;
          break;
        default:
          speed = 0.08 + Math.random() * 0.25;
          r = 0.4 + Math.random() * 2.0;
          hue = Math.random() > 0.88
            ? 220 + Math.random() * 40
            : Math.random() > 0.5
              ? 40 + Math.random() * 25
              : 0;
      }

      stars.push({
        x,
        y,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.1,
        vy: Math.sin(angle) * speed + (Math.random() - 0.5) * 0.1,
        r,
        opacity: kind === "sun" ? 0.6 + Math.random() * 0.4 : 0.25 + Math.random() * 0.55,
        hue,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: kind === "sun" ? 0.004 + Math.random() * 0.01 : 0.008 + Math.random() * 0.025,
        kind,
      });
    }

    function spawnComet(): void {
      const fromLeft = Math.random() > 0.5;
      comets.push({
        x: fromLeft ? -20 : w + 20,
        y: Math.random() * h * 0.6,
        vx: fromLeft ? 1 + Math.random() * 1.5 : -(1 + Math.random() * 1.5),
        vy: (Math.random() - 0.5) * 0.4,
        r: 1.2 + Math.random() * 1.5,
        tailLength: 40 + Math.random() * 60,
        opacity: 0.5 + Math.random() * 0.5,
      });
    }

    function spawnShootingStar(): void {
      const angle = Math.random() * Math.PI * 0.5 - Math.PI * 0.25;
      const speed = 8 + Math.random() * 6;
      shootingStars.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.5,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        progress: 0,
        lifetime: 20 + Math.random() * 15,
        opacity: 0.6 + Math.random() * 0.4,
      });
    }

    while (stars.length < MAX_STARS * 0.6) spawnStar();

    function handleMouse(e: MouseEvent) {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    }
    window.addEventListener("mousemove", handleMouse);

    let cometTimer = 0;
    let shootingTimer = 0;

    function drawBackground() {
      const grad = ctx.createRadialGradient(w / 2, h * 0.1, 0, w / 2, h / 2, Math.max(w, h));
      grad.addColorStop(0, "#1a1040");
      grad.addColorStop(0.45, "#0d1321");
      grad.addColorStop(1, "#080b14");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    function drawNebulaPulse(c: CanvasRenderingContext2D, cw: number, ch: number, f: number) {
      const cx = cw * 0.75 + Math.sin(f * 0.003) * 100;
      const cy = ch * 0.3 + Math.cos(f * 0.005) * 60;
      const pulse = Math.sin(f * 0.01) * 0.3 + 0.7;
      const radius = (80 + Math.sin(f * 0.02) * 30) * pulse;

      const grad = c.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `rgba(99, 102, 241, ${0.06 * pulse})`);
      grad.addColorStop(0.5, `rgba(139, 92, 246, ${0.03 * pulse})`);
      grad.addColorStop(1, "rgba(139, 92, 246, 0)");
      c.fillStyle = grad;
      c.fillRect(0, 0, cw, ch);
    }

    function drawBlackHole(c: CanvasRenderingContext2D, cw: number, ch: number, m: { x: number; y: number }, f: number) {
      const bx = cw * 0.2;
      const by = ch * 0.75;
      const distortion = Math.sin(f * 0.008) * 15;
      const cx = bx;
      const cy = by + distortion;
      const baseRadius = 40 + Math.sin(f * 0.015) * 10;

      const dx = m.x - cx;
      const dy = m.y - cy;
      const md = Math.sqrt(dx * dx + dy * dy);
      const pull = md < 300 ? (1 - md / 300) * 15 : 0;
      const radius = baseRadius + pull;

      const grad = c.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius);
      grad.addColorStop(0, "rgba(8, 11, 20, 0.9)");
      grad.addColorStop(0.4, "rgba(30, 15, 60, 0.5)");
      grad.addColorStop(0.7, "rgba(99, 102, 241, 0.08)");
      grad.addColorStop(1, "rgba(99, 102, 241, 0)");
      c.fillStyle = grad;
      c.fillRect(0, 0, cw, ch);

      c.beginPath();
      c.arc(cx, cy, radius * 0.15, 0, Math.PI * 2);
      c.fillStyle = "rgba(8, 11, 20, 1)";
      c.fill();
    }

    function drawComet(c: Comet) {
      c.x += c.vx;
      c.y += c.vy;

      const tailAngle = Math.atan2(c.vy, c.vx) + Math.PI;
      const tailEndX = c.x + Math.cos(tailAngle) * c.tailLength;
      const tailEndY = c.y + Math.sin(tailAngle) * c.tailLength;

      const gradient = ctx.createLinearGradient(c.x, c.y, tailEndX, tailEndY);
      gradient.addColorStop(0, `rgba(200, 220, 255, ${c.opacity})`);
      gradient.addColorStop(0.3, `rgba(160, 200, 255, ${c.opacity * 0.7})`);
      gradient.addColorStop(1, "rgba(100, 150, 255, 0)");

      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tailEndX, tailEndY);
      ctx.lineWidth = c.r;
      ctx.strokeStyle = gradient;
      ctx.stroke();

      const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r * 3);
      glow.addColorStop(0, `rgba(180, 210, 255, ${c.opacity})`);
      glow.addColorStop(1, "rgba(100, 150, 255, 0)");
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();
    }

    let frame = 0;

    function animate() {
      if (!running) return;
      frame++;

      ctx.clearRect(0, 0, w, h);
      drawBackground();

      if (settings.has("nebula_pulse")) {
        drawNebulaPulse(ctx, w, h, frame);
      }
      if (settings.has("black_hole")) {
        drawBlackHole(ctx, w, h, mouse, frame);
      }

      mouse.x += (targetMouse.x - mouse.x) * 0.04;
      mouse.y += (targetMouse.y - mouse.y) * 0.04;

      spawnAccumulator += SPAWN_RATE;
      while (spawnAccumulator >= 1 && stars.length < MAX_STARS) {
        spawnStar();
        spawnAccumulator -= 1;
      }

      cometTimer++;
      if (cometTimer > 400 && comets.length < 1 && settings.has("comet")) {
        spawnComet();
        cometTimer = 0;
      }

      shootingTimer++;
      if (shootingTimer > 300 && shootingStars.length < 1 && settings.has("shooting_star")) {
        spawnShootingStar();
        shootingTimer = 0;
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.twinklePhase += s.twinkleSpeed;
        s.x += s.vx;
        s.y += s.vy;

        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250 && dist > 0) {
          const force = (1 - dist / 250) * 0.25;
          s.x += (dx / dist) * force;
          s.y += (dy / dist) * force;
        }

        if (s.x < -50 || s.x > w + 50 || s.y < -50 || s.y > h + 50) {
          stars.splice(i, 1);
        }
      }

      for (const s of stars) {
        const twinkle = Math.sin(s.twinklePhase) * 0.25 + 0.75;
        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximity = dist < 180 ? (1 - dist / 180) * 0.45 : 0;
        const alpha = Math.min(1, s.opacity * twinkle + proximity);
        const r = s.r * (1 + proximity * 0.5);

        if (s.kind === "tesla_roadster") {
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
          ctx.beginPath();
          ctx.arc(0, 0, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = "6px sans-serif";
          ctx.fillText("🚗", -5, 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, r, 0, Math.PI * 2);

          if (s.hue > 0) {
            const hueAlpha = alpha * (s.hue > 200 ? 0.7 : 0.5);
            ctx.fillStyle = `hsla(${s.hue}, 80%, 75%, ${hueAlpha})`;
          } else {
            ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
          }
          ctx.fill();

          if (r > 0.6 && proximity > 0.1) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, r * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(129, 140, 248, ${proximity * 0.07})`;
            ctx.fill();
          }
        }
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        drawComet(comets[i]);
        if (comets[i].x < -100 || comets[i].x > w + 100 || comets[i].y < -100 || comets[i].y > h + 100) {
          comets.splice(i, 1);
        }
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.progress++;

        const lifeRatio = 1 - ss.progress / ss.lifetime;
        const alpha = ss.opacity * lifeRatio;

        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 3, ss.y - ss.vy * 3);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 8, ss.y - ss.vy * 8);
        ctx.lineWidth = 0.5;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
        ctx.stroke();

        if (ss.progress >= ss.lifetime || ss.x < -50 || ss.x > w + 50 || ss.y < -50 || ss.y > h + 50) {
          shootingStars.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    return () => {
      running = false;
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
