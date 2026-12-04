import type { ReactNode } from 'react';

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow"><span className="eyebrow-mark">✳</span>{children}</span>;
}
