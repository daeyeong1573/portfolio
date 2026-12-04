import type { ReactNode } from 'react';

export default function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block bg-label text-[#2a2418] font-mono font-semibold text-xs tracking-[.06em] px-[9px] py-[3px] border-[1.5px] border-[#2a2418] rounded-xs w-fit ${className}`}
    >
      {children}
    </span>
  );
}
