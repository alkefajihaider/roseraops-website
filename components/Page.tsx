import { leaf, rose, stem, type Tone } from '@/lib/rose.mjs';
import { PAGES } from '@/lib/constants';
import Bloom from './Bloom';

function plant(tone: Tone) {
  return (
    '<svg viewBox="-125 -112 250 410" style="height:100%;width:auto;display:block">' +
    stem('M0 0C-14 90 18 170 -6 300', 5) +
    leaf(-6, 150, -62, 1.05) +
    leaf(4, 176, 58, 1.1, true) +
    leaf(4, 226, -66, 1, true) +
    leaf(2, 250, 64, 0.95) +
    `<g class="head">${rose(tone, 4, 'bg')}</g></svg>`
  );
}

/** One page of the site: its content, then a closing section where the rose is fully open. */
export default function Page({
  href,
  tone,
  children,
  end,
}: {
  href: string;
  tone: Tone;
  children: React.ReactNode;
  end: React.ReactNode;
}) {
  const next = PAGES[PAGES.findIndex((p) => p.href === href) + 1];

  return (
    <>
      <Bloom markup={plant(tone)} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
        <section className="wrap flex min-h-screen flex-col justify-center pb-[76svh] pt-16 lg:pb-16">
          <div className="lg:max-w-[52%] xl:max-w-[34rem]">
            {end}
            {next && (
              <p className="mt-10 text-lg">
                Next:{' '}
                <a
                  href={next.href}
                  className="font-semibold text-emerald underline decoration-2 underline-offset-4 hover:text-forest"
                >
                  {next.label}
                </a>
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
