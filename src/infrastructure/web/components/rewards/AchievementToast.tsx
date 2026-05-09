"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

interface Toast {
  id: string;
  title: string;
  description: string;
  icon: string;
}

let addToastFn: ((toast: Toast) => void) | null = null;

export function showAchievementToast(title: string, description: string, icon: string) {
  if (addToastFn) {
    addToastFn({ id: crypto.randomUUID(), title, description, icon });
  }
}

export function AchievementToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    addToastFn = (toast: Toast) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 6000);
    };
    return () => { addToastFn = null; };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-slide-in cosmic-card flex items-start gap-3 border-primary/30 p-4 shadow-lg shadow-primary/5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-lg">
            {toast.icon}
          </span>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              {toast.title}
            </p>
            <p className="mt-0.5 text-xs text-muted">
              {toast.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
