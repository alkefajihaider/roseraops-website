'use client';

import { useState } from 'react';
import { DEMO_URL, NAV_LINKS } from '@/lib/constants';
import RoseMark from './RoseMark';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-white"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <a href="#" className="flex min-h-[44px] items-center gap-2 text-xl font-bold" aria-label="RoseraOps home">
          <span className="hidden min-[360px]:block">
            <RoseMark />
          </span>
          RoseraOps
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-medium text-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={DEMO_URL} className="btn !min-h-[44px] bg-action !px-4 !py-2 text-white hover:bg-pine">
            <span className="hidden sm:inline">See the&nbsp;</span>
            <span className="capitalize sm:normal-case">demo</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="min-h-[44px] rounded-lg border border-line px-3 font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white px-5 py-2 sm:px-8 lg:!hidden"
      >
        {NAV_LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
