import type { ReactNode } from "react";
import { PROMPT } from "@/constants/translations";
import GridBg from "./GridBg";

export function Command({ children }: { children: ReactNode }) {
  return <div className="command"><span>{PROMPT}</span> <span className="glow-text-dim">{children}</span></div>;
}

export function Badges({ items }: { items: readonly string[] }) {
  return <div className="flex flex-wrap gap-2">{items.map(item => <span key={item} className="skill-badge">{item}</span>)}</div>;
}

export function TerminalHeader({ file }: { file: string }) {
  return <div className="terminal-header">
    <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
    <span>{file} — whoisjamie@portfolio</span>
  </div>;
}

export default function SectionFrame({ children, command, title, intro }: { children: ReactNode; command: string; title: string; intro?: string }) {
  return <div className="section-scroll">
    <GridBg />
    <div className="section-content">
      <Command>{command}</Command>
      <header className="section-heading"><h1>{title}</h1>{intro && <p className="prose-copy">{intro}</p>}</header>
      {children}
    </div>
  </div>;
}
