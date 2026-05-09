interface ConceptCardProps {
  title: string;
  variant?: string;
  description?: string;
  hints?: string[];
}

export function ConceptCard({ title, variant, description, hints }: ConceptCardProps) {
  const icons: Record<string, string> = {
    code_sandbox: "💻",
    exercise: "🏋️",
    diagram: "🗺️",
  };

  return (
    <div className="cosmic-card mb-6 p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-xl">{icons[variant ?? ""] ?? "📌"}</span>
        <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
      </div>
      <div className="rounded-md border border-border bg-surface-elevated p-4">
        {variant === "exercise" && (
          <div>
            <p className="mb-3 text-sm text-muted">
              {description ?? "Complete this exercise to advance."}
            </p>
            {hints && hints.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-xs text-primary-glow hover:text-primary">
                  Hints
                </summary>
                <ul className="mt-2 space-y-1">
                  {hints.map((hint, i) => (
                    <li key={i} className="text-xs text-muted">
                      {hint}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        )}
        {variant === "code_sandbox" && (
          <p className="text-sm text-muted">
            Interactive code sandbox — coming in the next iteration.
          </p>
        )}
        {variant === "diagram" && (
          <p className="text-sm text-muted">
            Interactive diagram visualization — coming soon.
          </p>
        )}
      </div>
    </div>
  );
}
