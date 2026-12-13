"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { runInTerminal, scrollToId } from "../lib/terminal";

type NavItem = {
  label: string;
  href: string; // fallback if JavaScript is off
  code: string; // code-style text shown on desktop
  command?: string; // run this command in the terminal
  target?: string; // or scroll to this element id
};

const links: NavItem[] = [
  { label: "home", href: "/", code: `<Link href="/">` },
  {
    label: "about",
    href: "/#about",
    code: `<Link href="#about">`,
    command: "cat about",
  },
  {
    label: "projects",
    href: "/#projects",
    code: `<Link href="#projects">`,
    command: "cat projects",
  },
  {
    label: "contact",
    href: "/#contact",
    code: `<Link href="#contact">`,
    target: "contact",
  },
];

const GITHUB = "https://github.com/ruturajghadge";
const LINKEDIN = "https://www.linkedin.com/in/ruturaj-ghadge-444b6220a";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleClick = (item: NavItem) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);

    if (item.command) runInTerminal(item.command);
    else if (item.target) scrollToId(item.target);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 text-sm"
      >
        <Link
          href="/"
          onClick={handleClick(links[0])}
          className="whitespace-nowrap font-bold"
        >
          <span className="text-[#ff7b72]">const</span>{" "}
          <span className="text-purple">ruturaj</span>
          <span className="text-muted"> = () =&gt;</span>
        </Link>

        {/* Desktop links: code-style text always visible */}
        <div className="hidden items-center gap-2 md:flex">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={handleClick(item)}
              className="rounded-md px-4 py-2 text-green/80 transition-colors hover:text-green"
            >
              {item.code}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-blue underline-offset-4 hover:underline"
          >
            {"{github}"}
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="text-blue underline-offset-4 hover:underline"
          >
            {"{linkedin}"}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-md border border-line px-3 py-1.5 md:hidden"
        >
          {open ? "close" : "menu"}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-ink px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-sm">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={handleClick(item)}
                className="text-muted hover:text-green"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-5 pt-2 text-blue">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                {"{github}"}
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                {"{linkedin}"}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
