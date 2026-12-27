import Page from '@/components/Page';
import TimeEstimate from '@/components/TimeEstimate';
import {
  AI_HANDLES,
  BEFORE_AFTER,
  DEMO_URL,
  MAILTO,
  NEXT_UP,
  PLATFORMS,
  SAMPLE_JOB,
  STEPS,
  YOU_DECIDE,
} from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  '/how-it-helps/',
  'How RoseraOps helps project managers save time',
  'RoseraOps reads spreadsheets, invoices and PDFs, checks every date and quantity, and drafts the follow-ups.',
);

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-2xl">{title}</h3>
      <ul className="mt-3">
        {items.map((i) => (
          <li key={i} className="border-t border-line py-3 text-[17px]">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HowItHelps() {
  const flagged = SAMPLE_JOB.filter((m) => m.flag).length;

  return (
    <Page
      href="/how-it-helps/"
      tone="clay"
      end={
        <>
          <h2>See a morning with RoseraOps</h2>
          <p className="lede mt-4">
            The demo is a made-up electrical job. Open a flag, change the drafted email and approve it. Nothing is
            sent.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={DEMO_URL} className="btn-main">
              See the demo
            </a>
            <a href={MAILTO} className="btn-soft">
              Try it on one job
            </a>
          </div>
        </>
      }
    >
      <section className="wrap pb-12 pt-10 sm:pt-16">
        <h1 className="max-w-[11em]">Less chasing. More time to run the job.</h1>
        <p className="lede mt-6 sm:text-xl">
          Project managers spend their days moving facts between files and asking people for updates. RoseraOps does
          that part and brings you the decisions.
        </p>
      </section>

      <section className="wrap band !pt-0">
        <div className="card">
          <table className="block w-full text-left sm:table">
            <thead className="sr-only sm:not-sr-only sm:table-header-group">
              <tr>
                <th scope="col" className="w-1/2 pb-4 pr-8 font-display text-2xl font-semibold text-muted">
                  Today
                </th>
                <th scope="col" className="w-1/2 pb-4 font-display text-2xl font-semibold text-emerald">
                  With RoseraOps
                </th>
              </tr>
            </thead>
            <tbody className="block sm:table-row-group">
              {BEFORE_AFTER.map((r) => (
                <tr key={r.today} className="block border-t border-line py-4 first:border-t-0 sm:table-row sm:first:border-t">
                  <td className="block text-muted sm:table-cell sm:py-4 sm:pr-8 sm:align-top">
                    <span aria-hidden className="block text-sm font-semibold sm:hidden">
                      Today
                    </span>
                    {r.today}
                  </td>
                  <td className="mt-2 block font-semibold sm:table-cell sm:py-4 sm:align-top">
                    <span aria-hidden className="block text-sm text-emerald sm:hidden">
                      With RoseraOps
                    </span>
                    {r.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">What could your team get back?</h2>
        <p className="lede mb-9 mt-4">
          We have not measured time saved yet. The first jobs will record hours before and after. Until then, use your
          own numbers. The sliders start at the 5.5 hours a week found in the{' '}
          <a href="/research/" className="source !text-lg">
            2018 survey
          </a>
          .
        </p>
        <TimeEstimate />
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">From a pile of files to a clear morning</h2>
        <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden
            className="absolute bottom-10 left-[43px] top-10 w-[3px] rounded bg-[#6F9A83] md:inset-x-16 md:bottom-auto md:left-16 md:top-[70px] md:h-[3px] md:w-auto"
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex items-center gap-5 md:block">
              <img
                src={`/flowers/bloom-${i + 1}.svg`}
                alt=""
                width={140}
                height={140}
                className="w-[88px] shrink-0 md:w-[140px]"
              />
              <div className="rounded-2xl bg-ivory/90 md:mt-3">
                <h3>{s.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap band">
        <div className="card">
          <h2 className="max-w-2xl">
            {SAMPLE_JOB.length} materials checked. {flagged} need a person.
          </h2>
          <p className="lede mt-4">
            This is the made-up job in the demo. An open rose is on track. A bud needs a decision.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
            {SAMPLE_JOB.map((m) => (
              <li
                key={m.name}
                className={`flex items-center gap-2.5 rounded-2xl p-2 ${m.flag ? 'bg-blush' : ''}`}
              >
                <img src={m.flag ? '/flowers/bud.svg' : '/flowers/bloom-4.svg'} alt="" width={44} height={44} className="shrink-0" />
                <span className="min-w-0 leading-tight">
                  <span className="block text-[15px] font-medium">{m.name}</span>
                  <span className={`text-sm ${m.flag ? 'font-semibold text-clay' : 'text-muted'}`}>
                    {m.flag ?? 'On track'}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <div className="card">
          <h2 className="max-w-2xl">AI does the routine. You make the calls.</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
            <List title="AI handles" items={AI_HANDLES} />
            <List title="You decide" items={YOU_DECIDE} />
          </div>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Works from files, whatever your team uses</h2>
        <p className="lede mb-9 mt-4">
          Different jobs run on different platforms. Most of them can already export a file, so that is where
          RoseraOps starts. The demo can already read an Excel or CSV file in your browser, without uploading it. PDFs
          are planned, and nothing has been tested on a real job yet.
        </p>
        <div className="card">
          <table className="w-full text-left">
            <thead>
              <tr className="text-muted">
                <th scope="col" className="pb-3 pr-4 font-medium">
                  Platform
                </th>
                <th scope="col" className="hidden pb-3 pr-4 font-medium sm:table-cell">
                  What you would bring
                </th>
                <th scope="col" className="pb-3 font-medium">
                  File
                </th>
              </tr>
            </thead>
            <tbody>
              {PLATFORMS.map((p) => (
                <tr key={p.name} className="border-t border-line align-top">
                  <th scope="row" className="py-3.5 pr-4 font-semibold">
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline decoration-rose decoration-2 underline-offset-4">
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                    <span className="block text-sm font-normal text-muted sm:hidden">{p.what}</span>
                  </th>
                  <td className="hidden py-3.5 pr-4 sm:table-cell">{p.what}</td>
                  <td className="py-3.5">{p.formats}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-sm text-muted">Links go to each company’s own export instructions.</p>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Planned next</h2>
        <p className="lede mt-4">Once every item is in one place, the same record can check more of the job.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {NEXT_UP.map((n) => (
            <li key={n.title} className="rounded-3xl border border-line bg-white/85 p-6">
              <h3 className="text-2xl">{n.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{n.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
