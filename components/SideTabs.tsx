'use client';

import { usePathname } from 'next/navigation';
import { COMPANY, DEMO_URL, PAGES } from '@/lib/constants';

export default function SideTabs() {
  const path = usePathname().replace(/\/?$/, '/');

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-line bg-ivory px-5 sm:px-8 lg:fixed lg:inset-y-0 lg:left-0 lg:h-auto lg:w-60 lg:flex-col lg:items-stretch lg:justify-start lg:border-b-0 lg:border-r lg:px-4 lg:py-7">
        <a href="/" className="flex min-h-[44px] items-center gap-2 lg:px-2" aria-label="RoseraOps home">
          <img src="/flowers/bloom-4.svg" alt="" width={38} height={38} />
          <span className="font-display text-2xl font-semibold">RoseraOps</span>
        </a>

        <nav aria-label="Pages" className="hidden lg:mt-9 lg:block">
          <ul className="space-y-3">
            {PAGES.map((p) => {
              const here = p.href === path;
              return (
                <li key={p.href}>
                  <a
                    href={p.href}
                    aria-current={here ? 'page' : undefined}
                    className={`flex min-h-[52px] items-center gap-3 rounded-2xl px-3 text-base font-medium transition-colors ${
                      here ? 'bg-white shadow-card' : 'text-muted hover:bg-blush hover:text-ink'
                    }`}
                  >
                    <img src={here ? '/flowers/bloom-4.svg' : '/flowers/bud.svg'} alt="" width={30} height={30} />
                    {p.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="lg:mt-auto">
          <a href={DEMO_URL} className="btn-main !min-h-[44px] !px-5 !py-2 !leading-snug lg:w-full">
            See the demo
          </a>
          <a href={`mailto:${COMPANY.email}`} className="mt-3 hidden text-center text-sm text-muted hover:text-ink lg:block">
            {COMPANY.email}
          </a>
        </div>
      </header>

      <nav
        aria-label="Pages"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="mx-auto grid max-w-xl grid-cols-4">
          {PAGES.map((p) => {
            const here = p.href === path;
            return (
              <li key={p.href}>
                <a
                  href={p.href}
                  aria-current={here ? 'page' : undefined}
                  className={`flex min-h-[70px] flex-col items-center justify-center text-sm leading-tight ${
                    here ? 'font-semibold' : 'text-muted'
                  }`}
                >
                  <img src={here ? '/flowers/bloom-4.svg' : '/flowers/bud.svg'} alt="" width={28} height={28} />
                  {p.short}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
