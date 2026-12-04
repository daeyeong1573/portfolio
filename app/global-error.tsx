'use client';

import './globals.css';
import Tag from '../components/Tag';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-ink font-body text-[17px] leading-[1.7] break-keep wrap-anywhere antialiased grid min-h-screen place-items-center p-5">
        <main className="relative w-full max-w-[420px] bg-kraft border-2 border-kraft-deep rounded-sm text-[#20180b] shadow-[6px_6px_0_color-mix(in_srgb,var(--color-ink)_18%,transparent)]">
          <div className="relative grid gap-2 pt-[52px] px-5 pb-[18px] before:content-[''] before:absolute before:left-1/2 before:top-0 before:-translate-x-1/2 before:w-16 before:h-full before:bg-tape before:opacity-80 before:pointer-events-none">
            <Tag className="absolute top-3.5 left-3.5 z-1">DAMAGED · 파손 접수</Tag>
            <h1 className="relative font-display text-2xl leading-[1.25] bg-label border-[1.5px] border-[#2a2418] px-2.5 py-1 w-fit max-w-full">
              배송 중 문제가 생겼습니다
            </h1>
            <p className="relative text-[15px] leading-[1.55] bg-[color-mix(in_srgb,var(--color-label)_82%,transparent)] px-2 py-1 w-fit">
              잠시 후 다시 시도해 주세요.
            </p>
          </div>
          <div className="relative bg-label mx-3 mb-3 border-[1.5px] border-dashed border-[#2a2418] px-4 py-3.5">
            <button
              type="button"
              onClick={reset}
              className="font-semibold text-[15px] px-[18px] py-2.5 rounded-md border-2 border-ink bg-ink text-bg cursor-pointer hover:-translate-y-0.5"
            >
              다시 시도
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
