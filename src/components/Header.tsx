"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-base-700/60 bg-base-900/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-1.5">
          <span className="font-mono text-lg font-semibold tracking-tight text-ink-100">
            rzz
          </span>
          <span className="font-mono text-lg font-semibold tracking-tight text-signal-long">
            LAB
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className="text-ink-300 transition-colors hover:text-ink-100"
          >
            Signals
          </Link>
          <Link
            href="/method"
            className="text-ink-300 transition-colors hover:text-ink-100"
          >
            Method
          </Link>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-long opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-long" />
            </span>
            <span className="font-mono text-xs text-ink-300">LIVE</span>
          </div>
        </nav>
      </div>
    </header>
  );
}