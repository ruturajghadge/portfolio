"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/projects", label: "projects" },
  { href: "/contact", label: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 text-sm"
      >
        <Link href="/" className="whitespace-nowrap font-bold">
          <span className="text-[#ff7b72]">const</span>{" "}
          <span className="text-purple">ruturaj</span>
          <span className="text-muted"> = () =&gt;</span>
        </Link>

        {/* Desktop links: code-style text always visible */}
        <div className="hidden items-center gap-2 md:flex">
          {links.map(({ href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-4 py-2 transition-colors hover:text-green ${
                  active ? "bg-panel text-green" : "text-green/80"
                }`}
              >
                {`<Link href="${href}">`}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-blue underline-offset-4 hover:underline"
          >
            {"{github}"}
          </a>
          <a
            href="https://linkedin.com/in/your-username"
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
        <div id="mobile-menu" className="border-t border-line bg-ink px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={pathname === href ? "text-green" : "text-muted"}
              >
                {label}
              </Link>
            ))}
            <div className="flex gap-5 pt-2 text-blue">
              <a href="https://github.com/your-username">{"{github}"}</a>
              <a href="https://linkedin.com/in/your-username">{"{linkedin}"}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}