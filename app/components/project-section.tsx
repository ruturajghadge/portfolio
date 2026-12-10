
const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Tailwind",
  "MongoDB",
];

const projects = [
  {
    filename: "shop-app.tsx",
    stack: '["Next", "Node"]',
    live: "#",
    github: "#",
  },
  {
    filename: "dashboard.tsx",
    stack: '["React", "TS"]',
    live: "#",
    github: "#",
  },
  {
    filename: "api-server.ts",
    stack: '["Express"]',
    live: "#",
    github: "#",
  },
];

const experience = [
  {
    hash: "a1b2c3d",
    message: "Joined Company X as developer",
    year: "2026",
    head: true,
  },
  {
    hash: "e4f5a6b",
    message: "Built first full-stack project",
    year: "2025",
  },
  {
    hash: "9c8d7e6",
    message: "Started learning React",
    year: "2024",
  },
];

export default function PortfolioSections() {
  return (
    <main className="bg-[#0d1117] text-[#c9d1d9]">

      {/* TECH STACK */}
      <section className="border-b border-[#21262d] px-7 py-8 md:px-12">
        <p className="mb-5 font-mono text-sm text-[#8b949e]">
          // tech stack
        </p>

        <div className="flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#30363d] px-4 py-1 text-sm text-[#8b949e] transition-all duration-200 hover:border-[#7ee787] hover:text-[#7ee787]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

    </main>
  );
}
