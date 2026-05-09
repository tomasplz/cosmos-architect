"use client";

import { useEffect, useRef, useState } from "react";
import {
  CELESTIAL_UNLOCKS,
  loadCelestialSettings,
  isCelestialUnlocked,
} from "@/infrastructure/web/lib/celestial-unlocks";
import type { CelestialKind } from "@/infrastructure/web/lib/celestial-unlocks";
import { achievementRepo } from "@/infrastructure/web/lib/di";
import { REWARDS_CATALOG } from "@/../config/rewards-catalog";
import { ChevronLeft, ChevronRight, Play, Pause, Info } from "lucide-react";

interface Props {
  locale: "es" | "en";
}

const OBJECT_RENDERERS: Partial<Record<CelestialKind, (ctx: CanvasRenderingContext2D, x: number, y: number, time: number) => void>> = {
  star: (ctx, x, y, t) => {
    const r = 0.5 + Math.sin(t * 0.02 + x) * 0.3 + 1;
    const alpha = 0.5 + Math.sin(t * 0.03 + y) * 0.3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
    ctx.fill();
  },
  sun: (ctx, x, y, t) => {
    const pulse = Math.sin(t * 0.01) * 0.2 + 0.8;
    const r = 8 + pulse * 3;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "rgba(245, 200, 66, 0.9)");
    grad.addColorStop(0.3, "rgba(245, 180, 50, 0.5)");
    grad.addColorStop(1, "rgba(245, 150, 30, 0)");
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  },
  comet: (ctx, x, y, t) => {
    const angle = t * 0.005 + x * 0.01;
    const dx = Math.cos(angle) * 40;
    const dy = Math.sin(angle) * 40;
    const tx = x + dx;
    const ty = y + dy;
    const grad = ctx.createLinearGradient(x, y, tx, ty);
    grad.addColorStop(0, "rgba(200, 220, 255, 0.9)");
    grad.addColorStop(0.5, "rgba(150, 190, 255, 0.4)");
    grad.addColorStop(1, "rgba(100, 150, 255, 0)");
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(tx, ty);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = grad;
    ctx.stroke();
  },
  shooting_star: (ctx, x, y, t) => {
    const progress = (t % 100) / 100;
    const sx = x - 60 + progress * 120;
    const sy = y - 30 + progress * 60;
    const alpha = progress < 0.3 ? progress / 0.3 : (1 - progress) / 0.7;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - 15, sy - 8);
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0, alpha)})`;
    ctx.stroke();
  },
  tesla_roadster: (ctx, x, y, t) => {
    const dx = Math.cos(t * 0.003) * 30;
    const dy = Math.sin(t * 0.003) * 30;
    ctx.save();
    ctx.translate(x + dx, y + dy);
    ctx.font = "16px sans-serif";
    ctx.fillText("🚗", -8, 5);
    ctx.restore();
  },
  nebula_pulse: (ctx, x, y, t) => {
    const pulse = Math.sin(t * 0.008) * 0.4 + 0.6;
    const r = 50 + pulse * 20;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(99, 102, 241, ${0.1 * pulse})`);
    grad.addColorStop(0.5, `rgba(139, 92, 246, ${0.05 * pulse})`);
    grad.addColorStop(1, "rgba(139, 92, 246, 0)");
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  },
  black_hole: (ctx, x, y, t) => {
    const pulse = Math.sin(t * 0.01) * 5 + 20;
    const grad = ctx.createRadialGradient(x, y, pulse * 0.2, x, y, pulse);
    grad.addColorStop(0, "rgba(8, 11, 20, 1)");
    grad.addColorStop(0.5, "rgba(30, 15, 60, 0.6)");
    grad.addColorStop(1, "rgba(99, 102, 241, 0)");
    ctx.beginPath();
    ctx.arc(x, y, pulse, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  },
};

export function SanctuaryCanvas({ locale }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [unlockedKinds, setUnlockedKinds] = useState<CelestialKind[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [autoplay, setAutoplay] = useState(true);
  const [infoVisible, setInfoVisible] = useState(false);

  useEffect(() => {
    const load = async () => {
      const settings = loadCelestialSettings();
      const unlocked = await achievementRepo.getUnlockedIds("anonymous");
      const kinds = CELESTIAL_UNLOCKS
        .filter((u) => settings.has(u.kind) && isCelestialUnlocked(u, unlocked))
        .map((u) => u.kind);
      setUnlockedKinds([...new Set(kinds)]);
    };
    load();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let running = true;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth ?? 600;
      canvas.height = 400;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      if (!running) return;
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grad = ctx.createRadialGradient(canvas.width / 2, 0, 0, canvas.width / 2, canvas.height / 2, canvas.width);
      grad.addColorStop(0, "#1a1040");
      grad.addColorStop(1, "#080b14");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (selectedIndex >= 0 && selectedIndex < unlockedKinds.length) {
        const kind = unlockedKinds[selectedIndex];
        const renderer = OBJECT_RENDERERS[kind];
        if (renderer) {
          renderer(ctx, canvas.width / 2, canvas.height / 2, time);
        }
      } else {
        const cols = Math.ceil(Math.sqrt(unlockedKinds.length));
        const spacingX = canvas.width / Math.max(cols, 1);
        const spacingY = 120;
        unlockedKinds.forEach((kind, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = spacingX * col + spacingX / 2;
          const y = 80 + row * spacingY;
          const renderer = OBJECT_RENDERERS[kind];
          if (renderer) {
            renderer(ctx, x, y, time + i * 30);
            ctx.fillStyle = "#94a3b8";
            ctx.font = "10px sans-serif";
            ctx.textAlign = "center";
            const catalogEntry = REWARDS_CATALOG.find((e) => e.kind === kind);
            ctx.fillText(
              catalogEntry
                ? locale === "es" ? catalogEntry.name_es : catalogEntry.name_en
                : kind,
              x,
              y + 30,
            );
            ctx.textAlign = "start";
          }
        });
      }

      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    return () => {
      running = false;
      window.removeEventListener("resize", resize);
    };
  }, [unlockedKinds, selectedIndex, locale]);

  const selectedKind = selectedIndex >= 0 ? unlockedKinds[selectedIndex] : null;
  const catalogEntry = selectedKind ? REWARDS_CATALOG.find((e) => e.kind === selectedKind) : null;

  return (
    <div>
      <div className="cosmic-card overflow-hidden rounded-lg">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedIndex((p) => (p <= 0 ? -1 : p - 1))}
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
            disabled={unlockedKinds.length === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setAutoplay(!autoplay)}
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
          >
            {autoplay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setSelectedIndex((p) => {
              const next = p + 1;
              return next >= unlockedKinds.length ? 0 : next;
            })}
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
            disabled={unlockedKinds.length === 0}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted">
            {selectedIndex >= 0
              ? `${selectedIndex + 1} / ${unlockedKinds.length}`
              : `${unlockedKinds.length} ${locale === "es" ? "objetos" : "objects"}`}
          </span>
          <button
            onClick={() => setInfoVisible(!infoVisible)}
            className={`rounded-md p-1.5 transition-colors hover:bg-surface-elevated ${
              infoVisible ? "text-primary-glow" : "text-muted"
            }`}
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>

      {infoVisible && selectedKind && catalogEntry && (
        <div className="cosmic-card mt-4 p-4">
          <h4 className="mb-2 text-sm font-semibold">
            {locale === "es" ? catalogEntry.name_es : catalogEntry.name_en}
          </h4>
          <p className="mb-2 text-xs text-muted">
            {locale === "es" ? catalogEntry.description_es : catalogEntry.description_en}
          </p>
          {catalogEntry.astronomicalName && (
            <div className="mt-2 border-t border-border pt-2">
              <p className="text-xs font-medium text-primary-glow">
                🌌 {catalogEntry.astronomicalName}
              </p>
              <ul className="mt-1 space-y-0.5">
                {catalogEntry.astronomicalFacts?.map((fact, i) => (
                  <li key={i} className="text-xs text-muted">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {infoVisible && selectedIndex < 0 && (
        <div className="cosmic-card mt-4 p-4 text-center">
          <p className="text-sm text-muted">
            {locale === "es"
              ? "Seleccioná un objeto para ver información astronómica real."
              : "Select an object to view real astronomical information."}
          </p>
        </div>
      )}
    </div>
  );
}
