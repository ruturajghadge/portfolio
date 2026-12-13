"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { runInTerminal } from "../lib/terminal";

type Props = {
  command: string; // e.g. "cat projects"
  href: string; // fallback if JavaScript is off, e.g. "/#projects"
  className?: string;
  children: ReactNode;
};

export default function TerminalLink({
  command,
  href,
  className,
  children,
}: Props) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    runInTerminal(command);
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
