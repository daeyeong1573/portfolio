'use client';

import { useState, type ReactNode } from 'react';
import Tag from './Tag';

interface Item {
  no: string;
  title: string;
  one: string;
  body: ReactNode;
}

export default function Boxes({ items, openAll = false }: { items: Item[]; openAll?: boolean }) {
  const [open, setOpen] = useState<boolean[]>(() => items.map(() => false));
  const allOpen = open.every(Boolean);

  return (
    <>
      {openAll && (
        <button
          type="button"
          className="font-semibold text-[15px] no-underline px-[18px] py-2.5 rounded-md border-2 cursor-pointer hover:-translate-y-0.5 border-ink bg-transparent text-ink mb-5"
          onClick={() => setOpen(items.map(() => !allOpen))}
        >
          {allOpen ? '박스 전부 닫기' : '박스 전부 열기'}
        </button>
      )}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(310px,1fr))] gap-6 items-start">
        {items.map((item, i) => (
          <details
            key={item.no}
            open={open[i]}
            onToggle={(e) => {
              const isOpen = e.currentTarget.open;
              setOpen((prev) => (prev[i] === isOpen ? prev : prev.map((v, j) => (j === i ? isOpen : v))));
            }}
            className="group/box relative bg-kraft border-2 border-kraft-deep rounded-sm text-[#20180b] shadow-[6px_6px_0_color-mix(in_srgb,var(--color-ink)_18%,transparent)] motion-safe:transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 [interpolate-size:allow-keywords] motion-safe:[&::details-content]:h-0 motion-safe:[&::details-content]:overflow-clip motion-safe:[&::details-content]:[transition:height_.3s_ease,content-visibility_.3s_allow-discrete] motion-safe:[&[open]::details-content]:h-auto"
          >
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer pt-[52px] px-5 pb-[18px] grid gap-2 relative before:content-[''] before:absolute before:left-1/2 before:top-0 before:-translate-x-1/2 before:w-16 before:h-full before:bg-tape before:opacity-80 before:pointer-events-none">
              <Tag className="absolute top-3.5 left-3.5 z-1">{item.no}</Tag>
              <h3 className="relative font-display text-2xl leading-[1.25] bg-label border-[1.5px] border-[#2a2418] px-2.5 py-1 w-fit max-w-full">
                {item.title}
              </h3>
              <p className="relative text-[15px] leading-[1.55] bg-[color-mix(in_srgb,var(--color-label)_82%,transparent)] px-2 py-1 w-fit">
                {item.one}
              </p>
              <span className="relative font-mono font-semibold text-xs leading-normal mt-1 after:content-['▸_박스_열기'] group-open/box:after:content-['▾_박스_닫기']" />
            </summary>
            <div className="relative bg-label mx-3 mb-3 border-[1.5px] border-dashed border-[#2a2418] px-4 py-3.5">
              <ul className="pl-[18px] text-[15px] leading-[1.6] list-disc [&>li+li]:mt-1.5">{item.body}</ul>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
