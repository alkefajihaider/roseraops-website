import Page from '@/components/Page';
import { BELIEFS, COMPANY, MAILTO, STAGE } from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  '/about/',
  'About us | RoseraOps',
  'Why RoseraOps exists, what we believe about AI and people in construction, and who is building it.',
  '/og-about.png',
);

export default function About() {
  return (
    <Page
      href="/about/"
      tone="blush"
      end={
        <>
          <h2>Talk to us</h2>
          <p className="lede mt-4">
            If you manage construction jobs, invest in early companies or run an accelerator, we would like to hear
            from you.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={MAILTO} className="btn-main">
              Email RoseraOps
            </a>
            <a href={`mailto:${COMPANY.email}`} className="font-semibold underline decoration-rose decoration-2 underline-offset-4">
              {COMPANY.email}
            </a>
          </div>
        </>
      }
    >
      <section className="wrap pb-12 pt-10 sm:pt-16">
        <h1 className="max-w-[11em]">Good work blooms when the busywork is pruned.</h1>
        <p className="lede mt-6 sm:text-xl">
          A rose needs strong roots, a clear structure and regular pruning. So does a construction job. That is where
          our name comes from: the rose, and operations.
        </p>
      </section>

      <section className="wrap band !pt-0">
        <h2>What we believe</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {BELIEFS.map((b, i) => (
            <li key={b.title} className="flex gap-5 rounded-3xl border border-line bg-white/85 p-6">
              <img src={`/flowers/bloom-${i + 1}.svg`} alt="" width={72} height={72} className="shrink-0 self-start" />
              <div>
                <h3 className="text-2xl">{b.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{b.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap band">
        <div className="relative overflow-hidden rounded-3xl bg-emerald p-7 text-white sm:p-12">
          <img src="/flowers/bouquet.svg" alt="" width={420} height={420} className="pointer-events-none absolute -bottom-32 -right-28 hidden w-[420px] lg:block" />
          <h2 className="sr-only">Founder</h2>
          <blockquote className="relative max-w-2xl font-display text-2xl leading-snug sm:text-[2rem]">
            <p>
              “I track materials and submittals on large projects. I’m building RoseraOps because the chasing takes
              more time than the decisions.”
            </p>
          </blockquote>
          <p className="relative mt-7 text-xl font-semibold">Haider Alkefaji, founder</p>
          <ul className="relative mt-2 max-w-md text-lg leading-relaxed">
            <li>Associate project manager in construction</li>
            <li>Operations experience</li>
            <li>Electrical engineering background</li>
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <h2>Where we are today</h2>
        <dl className="card mt-8 !py-3">
          {STAGE.map((s) => (
            <div key={s.label} className="grid gap-x-6 border-t border-line py-5 first:border-t-0 sm:grid-cols-[120px_minmax(0,1fr)]">
              <dt className="font-display text-xl font-semibold text-clay">{s.label}</dt>
              <dd className="text-lg">{s.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Page>
  );
}
