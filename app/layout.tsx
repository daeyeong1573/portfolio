import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = { title: '김대영 포트폴리오' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className="motion-safe:scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-ink font-body text-[17px] leading-[1.7] break-keep wrap-anywhere antialiased">
        {children}
      </body>
    </html>
  );
}
