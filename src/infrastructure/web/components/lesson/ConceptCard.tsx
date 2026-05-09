interface ConceptCardProps {
  title: string;
  variant?: string;
}

export function ConceptCard({ title, variant }: ConceptCardProps) {
  const icons: Record<string, string> = {
    code_sandbox: "💻",
    quiz: "📝",
    exercise: "🏋️",
    diagram: "🗺️",
  };

  return (
    <div className="cosmic-card mb-6 p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-xl">{icons[variant ?? ""] ?? "📌"}</span>
        <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
      </div>
      <div className="rounded-md border border-border bg-surface-elevated p-4 text-center text-sm text-muted">
        {variant === "code_sandbox" &&
          "Interactive code sandbox — coming in the next iteration."}
        {variant === "exercise" && "Practical exercise — complete to advance."}
        {variant === "diagram" && "Interactive diagram visualization."}
      </div>
    </div>
  );
}
