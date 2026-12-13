const techStack = [
  "Vue.js",
  "Nuxt.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MySQL",
  "AWS",
  "Tailwind CSS",
];

export default function PortfolioSections() {
  return (
    <section className="border-b border-[#21262d] bg-[#0d1117] px-6 py-8 text-[#c9d1d9] md:px-12">
      <p className="mb-5 font-mono text-sm text-[#8b949e]">
        {"// tech stack"}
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
  );
}
