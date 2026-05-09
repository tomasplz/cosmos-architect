"use client";

import { useEffect, useState } from "react";
import { getCompleteLessonService, progressRepo } from "@/infrastructure/web/lib/di";

interface ProgressTrackerProps {
  lessonId: string;
}

export function ProgressTracker({ lessonId }: ProgressTrackerProps) {
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    progressRepo.getByUserAndLesson("anonymous", lessonId).then((p) => {
      if (p?.isCompleted) setCompleted(true);
    });
  }, [lessonId]);

  const handleComplete = async () => {
    setLoading(true);
    try {
      const service = getCompleteLessonService();
      await service.execute({
        userId: "anonymous",
        lessonId,
      });
      setCompleted(true);
    } finally {
      setLoading(false);
    }
  };

  if (completed) {
    return (
      <div className="flex items-center gap-2 rounded-md border border-green-500/30 bg-green-500/5 px-4 py-2 text-xs text-green-400 sm:text-sm">
        <span className="text-base">✅</span>
        Lesson completed
      </div>
    );
  }

  return (
    <button
      onClick={handleComplete}
      disabled={loading}
      className="rounded-md bg-primary px-5 py-2 text-xs font-medium text-white transition-all hover:bg-primary-glow hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50 sm:text-sm"
    >
      {loading ? "Completing..." : "Mark as Completed"}
    </button>
  );
}
