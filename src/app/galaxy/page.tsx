export default function GalaxyPage() {
  return (
    <div className="cosmic-gradient min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 text-center sm:mb-16">
          <h1 className="mb-3 text-2xl font-bold sm:text-4xl glow-text">
            Architecture Galaxy
          </h1>
          <p className="mx-auto max-w-lg text-sm text-muted sm:text-base">
            Welcome to the galaxy of software architecture knowledge. Each solar
            system represents a module, each planet a lesson waiting to be
            explored.
          </p>
        </div>

        <div className="cosmic-card p-6 text-center sm:p-10">
          <p className="mb-2 text-6xl">🌌</p>
          <h2 className="mb-2 text-lg font-semibold sm:text-xl">
            Hexagonal Fundamentals
          </h2>
          <p className="mb-4 text-sm text-muted sm:text-base">
            Your first solar system. 3 planets to discover.
          </p>
          <span className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary-glow sm:text-sm">
            Basic Level
          </span>
        </div>
      </div>
    </div>
  );
}
