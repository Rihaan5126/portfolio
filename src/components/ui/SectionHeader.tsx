import type { ReactNode } from "react";
import { revealDelay } from "./reveal";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  id,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow reveal mb-3">{eyebrow}</p>}
      <h2
        id={id}
        className="reveal text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.05] text-balance"
        style={revealDelay(80)}
      >
        {title}
      </h2>
      {description && (
        <p
          className="reveal text-muted mt-5 max-w-2xl text-lg leading-relaxed"
          style={revealDelay(160)}
        >
          {description}
        </p>
      )}
    </header>
  );
}
