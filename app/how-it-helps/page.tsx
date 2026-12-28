import Page from '@/components/Page';
import TimeEstimate from '@/components/TimeEstimate';
import {
  AI_HANDLES,
  BEFORE_AFTER,
  CONSTRUCTION_PLATFORMS,
  DEMO_URL,
  GENERAL_PLATFORMS,
  MAILTO,
  NEXT_UP,
  SAMPLE_JOB,
  STEPS,
  YOU_DECIDE,
} from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  '/how-it-helps/',
  'How AI could save project managers time | RoseraOps',
  'How RoseraOps would check dates, deliveries, approvals and invoices from Excel, SAP and PDF files, and draft the follow-up emails.',
  '/og-how-it-helps.png',
);

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="mt-5">
        {items.map((i) => (
          <li key={i} className="border-t border-line py-5">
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
          <p className="lede mt-6">
            The demo is a made-up construction project. Open a flag, change the drafted email and approve it. Nothing is
            sent.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={DEMO_URL} className="btn-main">
              See the demo
            </a>
            <a href={MAILTO} className="btn-soft">
              Contact us
            </a>
          </div>
        </>
      }
    >
      <section className="wrap pb-16 pt-14 sm:pb-24 sm:pt-24">
        <h1 className="max-w-[11em]">Less chasing. More time to run the project.</h1>
        <p className="lede mt-8 sm:text-xl">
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
                <tr
                  key={r.today}
                  className="block border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0 sm:table-row sm:first:border-t"
                >
                  <td className="block text-muted sm:table-cell sm:py-7 sm:pr-10 sm:align-top">
                    <span aria-hidden className="block text-sm font-semibold sm:hidden">
                      Today
                    </span>
                    {r.today}
                  </td>
                  <td className="mt-4 block font-semibold sm:table-cell sm:py-7 sm:align-top">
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
        <p className="lede mb-12 mt-6">
          We have not measured time saved yet, so use your own numbers. The hours slider starts at the 5.5 a week found
          in the{' '}
          <a href="/research/" className="source !text-lg">
            2018 survey
          </a>
          .
        </p>
        <TimeEstimate />
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">From a pile of files to a clear morning</h2>
        <ol className="relative mt-14 grid gap-12 xl:grid-cols-4 xl:gap-8">
          <span
            aria-hidden
            className="absolute bottom-10 left-[43px] top-10 w-[3px] rounded bg-[#6F9A83] xl:inset-x-16 xl:bottom-auto xl:left-16 xl:top-[70px] xl:h-[3px] xl:w-auto"
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex items-center gap-6 xl:block">
              <img
                src={`/flowers/bloom-${i + 1}.svg`}
                alt=""
                width={140}
                height={140}
                className="w-[88px] shrink-0 xl:w-[140px]"
              />
              <div className="rounded-2xl bg-ivory/90 xl:mt-6">
                <h3>{s.title}</h3>
                <p className="mt-2 text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap band">
        <div className="card">
          <h2 className="max-w-2xl">
            {SAMPLE_JOB.length} materials checked. <span className="whitespace-nowrap">{flagged} need a person.</span>
          </h2>
          <p className="lede mt-6">
            This is the made-up construction project in the demo. An open rose is on track. A bud needs a decision.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {SAMPLE_JOB.map((m) => (
              <li
                key={m.name}
                className={`items-center gap-4 rounded-2xl p-3.5 ${m.flag ? 'flex bg-blush' : 'hidden sm:flex'}`}
              >
                <img
                  src={m.flag ? '/flowers/bud.svg' : '/flowers/bloom-4.svg'}
                  alt=""
                  width={44}
                  height={44}
                  className="shrink-0"
                />
                <span className="min-w-0 leading-snug">
                  <span className="block font-medium">{m.name}</span>
                  <span className={`text-sm ${m.flag ? 'font-semibold text-clay' : 'text-muted'}`}>
                    {m.flag ?? 'On track'}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-4 p-3.5 font-medium sm:hidden">
            <img src="/flowers/bloom-4.svg" alt="" width={44} height={44} className="shrink-0" />
            The other {SAMPLE_JOB.length - flagged} are on track
          </p>
        </div>
      </section>

      <section className="wrap band">
        <div className="card">
          <h2 className="max-w-2xl">AI does the routine. You make the calls.</h2>
          <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-16">
            <List title="AI handles" items={AI_HANDLES} />
            <List title="You decide" items={YOU_DECIDE} />
          </div>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Works from files, whatever your team uses</h2>
        <p className="lede mb-12 mt-6">
          Different teams run on different platforms. Most of them can already export a file, so that is where RoseraOps
          starts. The demo can already read an Excel or CSV file in your browser, without uploading it. PDFs are
          planned, and there is no app to sign up for yet.
        </p>
        <div className="card">
          <table className="w-full text-left">
            <thead>
              <tr className="text-muted">
                <th scope="col" className="pb-5 pr-4 font-medium">
                  Platform
                </th>
                <th scope="col" className="hidden pb-5 pr-4 font-medium sm:table-cell">
                  What you would bring
                </th>
                <th scope="col" className="pb-5 font-medium">
                  File
                </th>
              </tr>
            </thead>
            {[
              { title: 'Construction', rows: CONSTRUCTION_PLATFORMS },
              { title: 'Any project', rows: GENERAL_PLATFORMS },
            ].map((group) => (
              <tbody key={group.title}>
                <tr className="border-t border-line">
                  <th
                    scope="colgroup"
                    colSpan={3}
                    className="pb-4 pt-10 font-display text-2xl font-semibold text-emerald"
                  >
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((p) => (
                  <tr key={p.name} className="border-t border-line align-top">
                    <th scope="row" className="py-6 pr-6 font-semibold">
                      {p.url ? (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-rose decoration-2 underline-offset-4"
                        >
                          {p.name}
                        </a>
                      ) : (
                        p.name
                      )}
                      <span className="mt-1 block text-sm font-normal text-muted sm:hidden">{p.what}</span>
                    </th>
                    <td className="hidden py-6 pr-6 sm:table-cell">{p.what}</td>
                    <td className="py-6">{p.formats}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
          <p className="mt-8 text-sm text-muted">Links go to each company’s own export instructions.</p>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Planned next</h2>
        <p className="lede mt-6">Once every item is in one place, the same record can check more of the project.</p>
        <ul className="mt-12 grid gap-6 xl:grid-cols-3">
          {NEXT_UP.map((n) => (
            <li key={n.title} className="rounded-3xl border border-line bg-white p-7 sm:p-9">
              <h3>{n.title}</h3>
              <p className="mt-3 text-muted">{n.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
