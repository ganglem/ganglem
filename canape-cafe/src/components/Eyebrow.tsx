import type { ReactNode } from 'react';

/** Kleine Großbuchstaben-Zeile über einer Überschrift. */
export function Eyebrow({ children, tone = 'berry' }: { children: ReactNode; tone?: 'berry' | 'pink' }) {
  return <span className={`eyebrow eyebrow--${tone}`}>{children}</span>;
}
