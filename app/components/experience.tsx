"use client";
 
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { RUN_COMMAND_EVENT } from "../lib/terminal";
 
/* ------------------------------------------------------------------ */
/*  YOUR DETAILS                                                       */
/* ------------------------------------------------------------------ */
 
const PROFILE = {
  email: "ruturajgha@gmail.com",
  github: "https://github.com/ruturajghadge",
  linkedin: "https://linkedin.com/in/ruturaj-ghadge-444b6220a",
  resume: "/Ruturaj-CV.pdf", // keep your CV at public/Ruturaj-CV.pdf
};
 
/* ------------------------------------------------------------------ */
/*  DATE HELPERS                                                       */
/* ------------------------------------------------------------------ */
 
type YM = [year: number, month: number]; // month is 1 to 12
 
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
 
const formatYM = ([y, m]: YM) => `${MONTHS[m - 1]} ${y}`;
 
const today = (): YM => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1];
};
 
// Counts both the first and the last month
const monthsBetween = (a: YM, b: YM) => (b[0] - a[0]) * 12 + (b[1] - a[1]) + 1;
 
const formatSpan = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
};
 
/* ------------------------------------------------------------------ */
/*  EXPERIENCE: newest job first. Copy an object to add another job.   */
/* ------------------------------------------------------------------ */
 
type Job = {
  role: string;
  company: string;
  location: string;
  start: YM;
  end?: YM; // leave out if you still work here
  project: string;
  stack: string[];
  responsibilities: string[];
  achievements: string[];
};
 
const jobs: Job[] = [
  {
    role: "Software Developer",
    company: "FourC Gemtech Pvt. Ltd.",
    location: "Pune",
    start: [2023, 7],
    project: "Diamondere - Jewelry E-commerce Platform",
    stack: [
      "Vue.js",
      "Nuxt 2 / Nuxt 4",
      "TypeScript",
      "Pinia",
      "Vite",
      "Node.js",
      "Express.js",
      "MySQL",
      "AWS S3, SQS, CloudFront",
      "JWT",
      "Axios",
    ],
    responsibilities: [
      "Built and maintained features with Vue.js, TypeScript and Pinia",
      "Refactored legacy components to the Vue Composition API for better reuse and maintainability",
      "Built backend features with Node.js and Express.js: REST APIs and JWT authentication",
      "Implemented AWS S3 uploads, storage and presigned URL access",
      "Created Amazon SQS queues and managed CloudFront distribution and cache invalidation",
      "Debugged production issues in payment gateways and multi-step checkout flows",
      "Integrated REST APIs using Axios",
    ],
    achievements: [
      "Helped migrate the enterprise platform from Nuxt 2 to Nuxt 4 and adopted Vite, supporting page-load and build-performance gains",
      "Independently built the Service Request module (product modifications, ring resizing, warranty claims, order cancellations), cutting manual support requests",
    ],
  },
  {
    role: "Software Developer",
    company: "AB Software Solutions",
    location: "Pune",
    start: [2022, 8],
    end: [2023, 6],
    project: "Adorn Paints and Tuljai",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    responsibilities: [
      "Built and maintained responsive websites with HTML5, CSS3, Bootstrap and JavaScript",
      "Added UI improvements and interactive features to improve usability",
      "Fixed UI defects and delivered client-requested updates with cross-functional teams",
    ],
    achievements: [
      "Optimized frontend code and reduced application load time by 30%",
      "UI/UX improvements contributed to a 20% increase in customer engagement",
    ],
  },
];
 
const careerStart = jobs[jobs.length - 1].start;
 
/* ------------------------------------------------------------------ */
/*  TERMINAL CONTENT                                                   */
/* ------------------------------------------------------------------ */
 
const availableCommands = [
  "help",
  "ls",
  "pwd",
  "whoami",
  "neofetch",
  "cat experience",
  "cat skills",
  "cat projects",
  "cat education",
  "cat about",
  "cat contact",
  "cat resume",
  "git log",
  "clear",
];
 
const HEADINGS = [
  "PROFESSIONAL EXPERIENCE",
  "KEY RESPONSIBILITIES",
  "ACHIEVEMENTS",
  "TECHNICAL SKILLS",
  "FEATURED PROJECTS",
  "EDUCATION",
  "ABOUT ME",
  "CONTACT",
  "GIT COMMIT HISTORY",
  "AVAILABLE COMMANDS",
];
 
const buildExperience = (): string[] => [
  " ",
  "╭──────────────────────────────────────────╮",
  "  PROFESSIONAL EXPERIENCE",
  "╰──────────────────────────────────────────╯",
  ...jobs.flatMap((job) => {
    const end = job.end ?? today();
    const period = `${formatYM(job.start)} - ${job.end ? formatYM(job.end) : "Present"}`;
 
    return [
      "",
      job.role,
      `${job.company} | ${job.location}`,
      `${period} (${formatSpan(monthsBetween(job.start, end))})`,
      `Project: ${job.project}`,
      "",
      "KEY RESPONSIBILITIES",
      "",
      ...job.responsibilities.map((item) => `  > ${item}`),
      "",
      "ACHIEVEMENTS",
      "",
      ...job.achievements.map((item) => `  + ${item}`),
      "",
      `Stack: ${job.stack.join(", ")}`,
      "",
      "────────────────────────────────────────────",
    ];
  }),
  "",
  "Type 'cat skills' to explore my technical skills.",
];
 
const fileSystem: Record<string, string[]> = {
  skills: [
    " ",
    "TECHNICAL SKILLS",
    "",
    "Languages   : JavaScript (ES6+), TypeScript",
    "Frontend    : Vue.js, Nuxt.js (Nuxt 2 / Nuxt 4), Composition API,",
    "              HTML5, CSS3, SCSS, jQuery",
    "UI & Style  : Tailwind CSS, Bootstrap, Bulma, Buefy",
    "Backend     : Node.js, Express.js, REST APIs, JWT",
    "Database    : MySQL",
    "State       : Pinia",
    "Cloud       : AWS S3, SQS, CloudFront",
    "Tools       : Git, Vite, Axios",
    "Practices   : Component-based architecture, unit testing,",
    "              performance optimization, Agile delivery",
    "",
    "Learning    : React.js, Redux, Next.js, Angular",
    "",
    "Primary professional stack: Vue.js, Nuxt.js, Node.js",
  ],
 
  projects: [
    " ",
    "FEATURED PROJECTS",
    "",
    "01. Diamondere - Jewelry E-commerce Platform",
    "    Nuxt 2 to Nuxt 4 migration, Service Request module,",
    "    AWS S3 / SQS / CloudFront, payment and checkout fixes",
    "",
    "02. Adorn Paints and Tuljai",
    "    Responsive websites, 30% faster load time",
    "",
    "03. Developer Portfolio",
    "    Personal portfolio built with Next.js and Tailwind",
    "",
    "More on GitHub: github.com/ruturajghadge",
  ],
 
  education: [
    " ",
    "EDUCATION",
    "",
    "B.Sc. in Computer Science and Technology",
    "Mumbai University | 2021",
    "",
    "Languages: English, Marathi",
  ],
 
  about: [
    " ",
    "ABOUT ME",
    "",
    "Hello! I'm Ruturaj Ghadge.",
    "",
    "I'm a Full Stack Developer with 4 years of experience",
    "building customer-facing web applications.",
    "",
    "I specialize in Vue.js, Nuxt.js, TypeScript and Node.js,",
    "and I have worked on e-commerce platforms, REST APIs,",
    "JWT authentication and AWS services.",
    "",
    "I like owning features end to end, from requirements",
    "to production support.",
    "",
    "Currently learning React.js, Redux, Next.js and Angular.",
  ],
 
  contact: [
    " ",
    "CONTACT",
    "",
    `Email    : ${PROFILE.email}`,
    `GitHub   : ${PROFILE.github.replace("https://", "")}`,
    `LinkedIn : ${PROFILE.linkedin.replace("https://", "")}`,
    "",
    "Open to new opportunities.",
  ],
};
 
const gitCommits = [
  {
    hash: "HEAD",
    branch: "main",
    message: "Software Developer at FourC Gemtech (Jul 2023 - Present)",
    detail: "Nuxt 4 migration | Service Request module | AWS",
  },
  {
    hash: "learning",
    branch: "side-branch",
    message: "Learning React and Angular",
    detail: "React.js | Redux | Next.js | Angular",
  },
  {
    hash: "2022-08",
    branch: "website",
    message: "Software Developer at AB Software Solutions (Aug 2022 - Jun 2023)",
    detail: "Adorn Paints | Tuljai | 30% faster load time",
  },
  {
    hash: "2021",
    branch: "education",
    message: "B.Sc. in Computer Science and Technology",
    detail: "Mumbai University",
  },
];
 
type HistoryItem = { id: number; command: string; output: string[] };
 
const SHOW_ALL = Number.MAX_SAFE_INTEGER;
 
/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */
 
export default function ExperienceTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [draft, setDraft] = useState("");
  const [activeOutput, setActiveOutput] = useState<number | null>(null);
  const [visibleLines, setVisibleLines] = useState(0);
  const [suggestions, setSuggestions] = useState(false);
 
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
 
  // LINE-BY-LINE TYPING ANIMATION
  useEffect(() => {
    if (activeOutput === null) return;
 
    const current = history.find((item) => item.id === activeOutput);
    if (!current || visibleLines >= current.output.length) return;
 
    const timer = setTimeout(() => setVisibleLines((prev) => prev + 1), 35);
    return () => clearTimeout(timer);
  }, [activeOutput, visibleLines, history]);
 
  // AUTO SCROLL (only the terminal, never the whole page)
  useEffect(() => {
    if (history.length === 0) return;
    const box = scrollRef.current;
    box?.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [history, visibleLines]);
 
  const getOutput = (command: string): string[] => {
    switch (command) {
      case "help":
        return [
          "AVAILABLE COMMANDS",
          "",
          "  ls                 List available files",
          "  pwd                Show current directory",
          "  whoami             About the developer",
          "  neofetch           Quick profile summary",
          "  cat experience     Professional experience",
          "  cat skills         Technical skills",
          "  cat projects       Featured projects",
          "  cat education      Education",
          "  cat about          About me",
          "  cat contact        Email and social links",
          "  cat resume         Open resume",
          "  git log            View professional journey",
          "  clear              Clear terminal",
          "",
          "TIP: Press TAB for autocomplete. Press ENTER to skip typing.",
        ];
 
      case "ls":
        return [
          "about/",
          "contact/",
          "education/",
          "experience/",
          "projects/",
          "skills/",
          "Ruturaj-CV.pdf",
        ];
 
      case "pwd":
        return ["/home/ruturaj/portfolio"];
 
      case "whoami":
        return ["ruturaj", "Full Stack Developer", "Pune, India"];
 
      case "neofetch":
        return [
          "ruturaj@portfolio",
          "-----------------",
          `Role       : ${jobs[0].role}`,
          `Company    : ${jobs[0].company}`,
          "Location   : Pune, India",
          `Experience : ${formatSpan(monthsBetween(careerStart, today()))}`,
          "Stack      : Vue.js, Nuxt.js, TypeScript, Node.js",
          "Learning   : React.js, Redux, Next.js, Angular",
          "Status     : Open to new opportunities",
        ];
 
      case "cat experience":
        return buildExperience();
 
      case "cat skills":
        return fileSystem.skills;
 
      case "cat projects":
        return fileSystem.projects;
 
      case "cat education":
        return fileSystem.education;
 
      case "cat about":
        return fileSystem.about;
 
      case "cat contact":
        return fileSystem.contact;
 
      case "cat resume":
        window.open(PROFILE.resume, "_blank");
        return ["Opening Ruturaj-CV.pdf ..."];
 
      case "git log":
        return [
          "GIT COMMIT HISTORY",
          "",
          ...gitCommits.flatMap((commit, index) => [
            `${index === 0 ? "●" : "│"} ${commit.hash} (${commit.branch})`,
            `│   ${commit.message}`,
            `│   ${commit.detail}`,
            "",
          ]),
        ];
 
      // Easter egg: not listed in help
      case "sudo hire ruturaj":
        return [
          "[sudo] password for recruiter: ********",
          "Access granted.",
          "",
          "Great choice. Start the process by email:",
          PROFILE.email,
        ];
 
      default:
        return [
          `bash: ${command}: command not found`,
          "Type 'help' to see available commands.",
        ];
    }
  };
 
  const executeCommand = (rawCommand: string) => {
    const command = rawCommand.trim().toLowerCase().replace(/\s+/g, " ");
 
    // ENTER on an empty line skips the typing animation
    if (!command) {
      setVisibleLines(SHOW_ALL);
      return;
    }
 
    // CLEAR TERMINAL
    if (command === "clear") {
      setHistory([]);
      setActiveOutput(null);
      setVisibleLines(0);
      setInput("");
      setHistoryIndex(-1);
      setSuggestions(false);
      return;
    }
 
    const output = getOutput(command);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
 
    idRef.current += 1;
    const newEntry: HistoryItem = { id: idRef.current, command, output };
 
    setHistory((prev) => [...prev, newEntry]);
    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);
    setDraft("");
    setActiveOutput(newEntry.id);
    setVisibleLines(reduceMotion ? SHOW_ALL : 0);
    setInput("");
    setSuggestions(false);
  };
 
  // AUTO-TYPE A COMMAND (fired by the navbar and the hero button)
  const executeRef = useRef(executeCommand);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    executeRef.current = executeCommand;
  });

  useEffect(() => {
    const stopTyping = () => {
      if (typingRef.current) clearTimeout(typingRef.current);
    };

    const onRun = (event: Event) => {
      const command = (event as CustomEvent<string>).detail;
      stopTyping();
      setSuggestions(false);
      setHistoryIndex(-1);

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        executeRef.current(command);
        return;
      }

      setInput("");
      let typed = 0;

      const typeNext = () => {
        typed += 1;
        setInput(command.slice(0, typed));

        if (typed < command.length) {
          typingRef.current = setTimeout(typeNext, 55);
        } else {
          // short pause, then "press Enter"
          typingRef.current = setTimeout(
            () => executeRef.current(command),
            400
          );
        }
      };

      // wait for the page to finish scrolling to the terminal
      typingRef.current = setTimeout(typeNext, 600);
    };

    window.addEventListener(RUN_COMMAND_EVENT, onRun);
    return () => {
      window.removeEventListener(RUN_COMMAND_EVENT, onRun);
      stopTyping();
    };
  }, []);

  // KEYBOARD INTERACTIONS
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
    }
 
    // COMMAND HISTORY - UP ARROW
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
 
      if (historyIndex === -1) setDraft(input);
 
      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
 
      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex]);
    }
 
    // COMMAND HISTORY - DOWN ARROW
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
 
      const nextIndex = historyIndex + 1;
 
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput(draft);
      } else {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    }
 
    // AUTOCOMPLETE - TAB
    if (e.key === "Tab") {
      e.preventDefault();
 
      const matches = availableCommands.filter((command) =>
        command.startsWith(input.toLowerCase().trim())
      );
 
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setSuggestions(true);
      }
    }
 
    // ESCAPE
    if (e.key === "Escape") {
      setSuggestions(false);
    }
  };
 
  // Autocomplete chips fill the input. Quick-command buttons run right away.
  const selectCommand = (command: string) => {
    setInput(command);
    setSuggestions(false);
    inputRef.current?.focus();
  };
 
  const runCommand = (command: string) => {
    executeCommand(command);
    inputRef.current?.focus();
  };
 
  const filteredCommands = availableCommands.filter((command) =>
    command.startsWith(input.toLowerCase().trim())
  );
 
  const lineClass = (line: string) => {
    if (HEADINGS.some((heading) => line.includes(heading))) {
      return "font-semibold text-[#79c0ff]";
    }
    if (line.startsWith("  >") || line.startsWith("  +")) {
      return "text-[#7ee787]";
    }
    return "text-[#c9d1d9]";
  };
 
  return (
    <section
      id="experience"
      className="border-b border-[#21262d] bg-[#0d1117] px-6 py-16 md:px-12"
    >
      <div>
        {/* SECTION HEADING */}
        <div className="mb-8">
          <p className="mb-2 font-mono text-sm text-[#8b949e]">
            {"// experience as a git log"}
          </p>
 
          <h2 className="text-2xl font-bold text-[#f0f6fc] sm:text-3xl">
            Explore my journey
            <span className="text-[#7ee787]">.</span>
          </h2>
 
          <p className="mt-2 text-sm text-[#8b949e]">
            Explore my professional journey using terminal commands.
          </p>
        </div>
 
        {/* TERMINAL WINDOW */}
        <div
          id="terminal"
          className="scroll-mt-24 overflow-hidden rounded-xl border border-[#30363d] bg-[#0d1117] shadow-2xl"
          onClick={() => inputRef.current?.focus()}
        >
          {/* TERMINAL TITLE BAR */}
          <div className="flex items-center justify-between border-b border-[#30363d] bg-[#161b22] px-4 py-3">
            <div className="flex gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
 
            <div className="flex items-center gap-2 font-mono text-xs text-[#8b949e]">
              <span>terminal</span>
              <span>—</span>
              <span>ruturaj@portfolio</span>
            </div>
 
            <span className="font-mono text-xs text-[#7ee787]">bash</span>
          </div>
 
          {/* TERMINAL CONTENT */}
          <div
            ref={scrollRef}
            role="log"
            aria-label="Terminal output"
            className="max-h-[460px] min-h-[300px] overflow-y-auto p-5 font-mono text-xs leading-6 sm:p-6 sm:text-sm"
          >
            {/* WELCOME */}
            <div className="mb-5 space-y-1">
              <p className="text-[#7ee787]">
                Welcome to Ruturaj&apos;s portfolio terminal!
              </p>
 
              <p className="text-[#8b949e]">
                Type <span className="text-[#79c0ff]">help</span> to see
                available commands.
              </p>
            </div>
 
            {/* COMMAND OUTPUT */}
            {history.map((item) => (
              <div key={item.id} className="mb-5">
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="text-[#7ee787]">ruturaj@portfolio:~$</span>
                  <span className="text-[#f0f6fc]">{item.command}</span>
                </div>
 
                <div className="space-y-0.5 pl-1">
                  {item.output
                    .slice(
                      0,
                      item.id === activeOutput
                        ? visibleLines
                        : item.output.length
                    )
                    .map((line, index) => (
                      <p
                        key={index}
                        className={`whitespace-pre-wrap ${lineClass(line)}`}
                      >
                        {line || "\u00A0"}
                      </p>
                    ))}
                </div>
              </div>
            ))}
 
            {/* CURRENT INPUT */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeCommand(input);
              }}
              className="flex items-center gap-2"
            >
              <span className="shrink-0 text-[#7ee787]">
                ruturaj@portfolio:~$
              </span>
 
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setHistoryIndex(-1);
                  setSuggestions(false);
                }}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="Type a command..."
                aria-label="Terminal command"
                className="min-w-0 flex-1 bg-transparent text-[#f0f6fc] outline-none placeholder:text-[#7d8590]"
              />
 
              <span
                className="animate-pulse text-[#7ee787]"
                aria-hidden="true"
              >
                ▊
              </span>
            </form>
 
            {/* AUTOCOMPLETE */}
            {suggestions && (
              <div className="mt-3 flex flex-wrap gap-2">
                {filteredCommands.map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => selectCommand(command)}
                    className="rounded border border-[#30363d] px-2 py-1 text-xs text-[#79c0ff] hover:border-[#7ee787]"
                  >
                    {command}
                  </button>
                ))}
              </div>
            )}
          </div>
 
          {/* COMMAND QUICK ACCESS */}
          <div className="border-t border-[#30363d] bg-[#161b22] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-[#8b949e]">
                QUICK COMMANDS (TAP TO RUN)
              </p>
 
              <p className="font-mono text-[10px] text-[#7d8590]">
                ↑ ↓ HISTORY · TAB AUTOCOMPLETE
              </p>
            </div>
 
            <div className="flex flex-wrap gap-2">
              {availableCommands.map((command) => (
                <button
                  key={command}
                  type="button"
                  onClick={() => runCommand(command)}
                  className="rounded-md border border-[#30363d] px-3 py-1.5 font-mono text-xs text-[#8b949e] transition hover:border-[#7ee787] hover:text-[#7ee787]"
                >
                  {command}
                </button>
              ))}
            </div>
 
            <p className="mt-3 text-right font-mono text-[10px] text-[#7d8590]">
              PRESS ENTER ↵ TO EXECUTE
            </p>
          </div>
        </div>
      </div>
 
      {/* CONTACT CTA */}
      <div
        id="contact"
        className="flex scroll-mt-24 flex-col items-center border-b border-[#21262d] px-6 py-8 text-center"
      >
        <p className="mb-4 font-mono text-sm text-[#8b949e]">
          {"// let's build something together"}
        </p>
 
        <a
          href={`mailto:${PROFILE.email}`}
          className="rounded-lg bg-[#7ee787] px-5 py-2 font-mono text-sm font-medium text-[#0d1117] transition-all duration-200 hover:bg-[#56d364] hover:shadow-[0_0_20px_rgba(126,231,135,0.2)]"
        >
          Contact me
        </a>
      </div>
 
      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-3 px-1 py-5 font-mono text-xs text-[#8b949e] sm:flex-row sm:items-center">
        <p>{"// built with Next.js and Tailwind"}</p>
 
        <div className="flex gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#7ee787]"
          >
            {"{github}"}
          </a>
 
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#7ee787]"
          >
            {"{linkedin}"}
          </a>
        </div>
      </footer>
    </section>
  );
}
 