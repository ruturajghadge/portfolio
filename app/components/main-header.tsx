import Image from "next/image";
import TerminalLink from "./terminal-link";

const skills = [
  { name: "Vue.js", tone: "text-green" },
  { name: "Nuxt.js", tone: "text-green" },
  { name: "Node.js", tone: "text-green" },
  { name: "JavaScript", tone: "text-blue" },
  { name: "TypeScript", tone: "text-blue" },
  { name: "React.js", tone: "text-blue" },
];

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-12 overflow-x-clip px-6 py-12 lg:min-h-[calc(100vh-66px)] lg:grid-cols-[1.15fr_.85fr] lg:py-0">
      {/* Text */}
      <section>
        <p className="rise text-sm text-muted" style={{ animationDelay: "50ms" }}>
          // hello, world
        </p>

        <h1
          className="rise mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
          style={{ animationDelay: "150ms" }}
        >
          Hi, I&apos;m <span className="text-green">Ruturaj</span>
          <span aria-hidden="true" className="cursor" />
        </h1>

        <h2
          className="rise mt-5 text-2xl font-medium text-[#cdd6e3] sm:text-3xl"
          style={{ animationDelay: "250ms" }}
        >
          Full Stack Developer
        </h2>

        <p
          className="rise mt-6 max-w-xl text-base leading-8 text-muted"
          style={{ animationDelay: "350ms" }}
        >
          I build modern, scalable and user-friendly web applications using
          Vue.js, Nuxt.js, Node.js and modern JavaScript technologies.
        </p>

        <ul
          aria-label="Skills"
          className="rise mt-7 flex flex-wrap gap-2.5 text-xs"
          style={{ animationDelay: "450ms" }}
        >
          {skills.map((s) => (
            <li
              key={s.name}
              className={`rounded-md border border-[#2c3a50] bg-panel px-3 py-1.5 ${s.tone}`}
            >
              {s.name}
            </li>
          ))}
        </ul>

        <div
          className="rise mt-9 flex flex-wrap gap-4"
          style={{ animationDelay: "550ms" }}
        >
          <TerminalLink
            command="cat projects"
            href="/#projects"
            className="group inline-flex items-center gap-3 rounded-lg bg-green px-6 py-3.5 text-sm font-bold text-[#06210f] transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-6px_rgba(110,231,135,.55)]"
          >
            View projects
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </TerminalLink>

          <a
            href="/Ruturaj-CV.pdf"
            download
            className="inline-flex items-center rounded-lg border border-[#2c3a50] px-6 py-3.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-green"
          >
            Download CV
          </a>
        </div>
      </section>

      {/* Photo */}
      <section
        aria-label="Profile photo"
        className="rise relative mx-auto w-full max-w-[240px] sm:max-w-[320px] lg:max-w-[460px]"
        style={{ animationDelay: "300ms" }}
      >
        <div
          aria-hidden="true"
          className="absolute -inset-6 lg:-inset-16"
          style={{
            background:
              "radial-gradient(closest-side, rgba(110,231,135,.22), transparent 70%)",
          }}
        />

        <div className="relative aspect-square">
          {/* Rotating dashed orbit */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="orbit absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]"
          >
            <circle
              cx="50"
              cy="50"
              r="49"
              fill="none"
              stroke="#6ee787"
              strokeOpacity=".35"
              strokeWidth=".35"
              strokeDasharray="1.2 2.4"
            />
            <circle cx="50" cy="1" r="1.4" fill="#6ee787" />
          </svg>

          <div className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-green bg-panel">
            <Image
              src="/Ruturaj.png" /* put your photo in /public */
              alt="Portrait of Ruturaj"
              fill
              priority
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 320px, 240px"
              className="object-cover"
            />
            {/* Edge vignette to blend the bright photo into the dark page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{ boxShadow: "inset 0 0 60px 10px rgba(10,14,22,.55)" }}
            />
          </div>

        </div>

        {/* Badge: below the photo on mobile, overlapping it on large screens */}
        <div className="relative z-10 mx-auto mt-6 flex w-fit items-center gap-2.5 rounded-full border border-[#2c3a50] bg-[#0d1117] px-4 py-2 text-xs font-medium shadow-xl lg:absolute lg:-bottom-3 lg:left-2 lg:mx-0 lg:mt-0">
          <span className="dot h-2.5 w-2.5 rounded-full bg-green" />
          Available for work
        </div>
      </section>
    </section>
  );
}