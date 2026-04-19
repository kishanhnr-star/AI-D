const structureSections = [
  {
    title: "App Shell",
    path: "app/",
    description:
      "Next.js entry point for the user-facing upload flow, results screens, and future API routes."
  },
  {
    title: "Detection Domain",
    path: "lib/detection/",
    description:
      "Shared types, thresholds, evidence chips, and utility helpers for scoring and trust messaging."
  },
  {
    title: "Project Config",
    path: "package.json, tsconfig.json, next.config.ts",
    description:
      "Base runtime and TypeScript setup so tomorrow we can add API handlers and UI without reworking the foundation."
  }
];

const tomorrowSteps = [
  "Set up the upload workflow and create the first detection job endpoint.",
  "Add an in-memory job store and result polling.",
  "Build the first result card with red, amber, and gray verdict states."
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Day 1: Project Structure</p>
        <h1>AI-D is set up as a clean starter for the deepfake detection MVP.</h1>
        <p className="hero-copy">
          Today we are keeping the scope intentionally small: project structure,
          shared detection foundations, and a minimal app shell. Tomorrow we can
          layer the upload flow, API routes, and scoring pipeline on top of
          this.
        </p>
      </section>

      <section className="structure-grid">
        {structureSections.map((section) => (
          <article className="structure-card" key={section.title}>
            <p className="card-path">{section.path}</p>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </article>
        ))}
      </section>

      <section className="next-panel">
        <div>
          <p className="eyebrow">Tomorrow</p>
          <h2>Planned next slices</h2>
        </div>
        <ol className="next-list">
          {tomorrowSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
