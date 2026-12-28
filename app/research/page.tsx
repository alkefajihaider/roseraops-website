import Page from '@/components/Page';
import Source from '@/components/Source';
import { CHANGE_ORDER_DAYS, LOST_HOURS, MAILTO, SOURCES } from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  '/research/',
  'Construction project tracking statistics and research | RoseraOps',
  'Sourced figures on hours lost to searching for project data, change order delays, spreadsheet use and equipment lead times in construction.',
  '/og-research.png',
);

/** One bar out of 100%, with the value printed beside it. */
function Share({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <p className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5">
        <span className="font-display text-5xl font-semibold">{value}%</span>
        <span className="text-lg">{label}</span>
      </p>
      <div className="mt-5 h-4 rounded-r bg-blush" aria-hidden>
        <div className="h-full rounded-r bg-clay" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Finding({
  value,
  title,
  source,
  children,
}: {
  value: string;
  title: string;
  source: keyof typeof SOURCES;
  children?: React.ReactNode;
}) {
  return (
    <div className="card flex flex-col">
      <p className="font-display text-5xl font-semibold text-clay sm:text-6xl">{value}</p>
      <p className="mt-5 text-lg">{title}</p>
      {children}
      <p className="mt-auto pt-9">
        <Source id={source} />
      </p>
    </div>
  );
}

export default function Research() {
  return (
    <Page
      href="/research/"
      tone="gold"
      end={
        <>
          <h2>What the studies do not prove</h2>
          <p className="lede mt-6">
            They show the problem is real. They do not show that RoseraOps fixes it or that contractors will pay for
            it. The PlanGrid, Procore and Clearstory studies also come from companies that sell construction software.
          </p>
          <p className="lede mt-6">The next step is to interview project managers.</p>
          <a href={MAILTO} className="btn-main mt-10">
            Share how you do it today
          </a>
        </>
      }
    >
      <section className="wrap pb-16 pt-14 sm:pb-24 sm:pt-24">
        <h1 className="max-w-[12em]">The waits are long, and the tracking is still by hand.</h1>
        <p className="lede mt-8 sm:text-xl">
          We looked for evidence on three questions: how much time goes into finding information, how contractors track
          work now, and what late materials do to a job.
        </p>
      </section>

      <section className="wrap band !pt-0">
        <div className="grid gap-8 xl:grid-cols-2">
          <Finding value="14 hours" title="or more lost each week per person. Looking for information took the most." source="fmi">
            <dl className="mt-9 space-y-6">
              {LOST_HOURS.map((h) => (
                <div key={h.label}>
                  <dt className="flex justify-between gap-3">
                    <span>{h.label}</span>
                    <span className="font-semibold">{h.shown}</span>
                  </dt>
                  <dd className="mt-2 h-4 rounded-r bg-clay" style={{ width: `${(h.hours / 5.5) * 100}%` }} aria-hidden />
                </div>
              ))}
            </dl>
          </Finding>
          <Finding value="48 days" title="on average from a signed work ticket to a signed change order." source="changeOrders">
            <dl className="mt-9 space-y-6">
              {CHANGE_ORDER_DAYS.map((d) => (
                <div key={d.label}>
                  <dt>
                    <span className="font-semibold">{d.days} days</span> {d.label}
                  </dt>
                  <dd className="mt-2 h-4 rounded-r bg-clay" style={{ width: `${(d.days / 26) * 100}%` }} aria-hidden />
                </div>
              ))}
            </dl>
          </Finding>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Specialty contractors feel it most in materials</h2>
        <div className="card mt-12">
          <div className="grid gap-14">
            <Share value={39} label="still mainly used spreadsheets, whiteboards or paper for key work" />
            <Share value={42} label="named material shortages, delays or price swings a top cause of lost margin" />
          </div>
          <p className="mt-10">
            <Source id="dodge" />
          </p>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Electrical equipment leaves no room for a missed email</h2>
        <div className="card mt-12">
          <p className="text-lg">
            <span className="font-display text-5xl font-semibold">37 weeks</span> is the forecast wait for switchgear,
            out of a 52-week year.
          </p>
          <div className="mt-8 grid grid-cols-[repeat(26,minmax(0,1fr))] gap-[2px] sm:grid-cols-[repeat(52,minmax(0,1fr))]" aria-hidden>
            {Array.from({ length: 52 }, (_, i) => (
              <span key={i} className={`h-8 rounded-sm ${i < 37 ? 'bg-clay' : 'bg-blush'}`} />
            ))}
          </div>
          <p className="mt-8 text-muted">DPR says its forecasts depend on the project and supplier.</p>
          <p className="mt-4">
            <Source id="dpr" />
          </p>
          <div className="mt-14 border-t border-line pt-14">
            <Share value={29} label="of firms reported delays from electrical equipment lead times or shortages" />
            <p className="mt-8">
              <Source id="agc" />
            </p>
          </div>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">The market, and who we would serve first</h2>
        <p className="lede mb-12 mt-6">
          Specialty contractors who install made-to-order equipment, such as electrical and mechanical firms. They own
          the order, the submittal and the blame when something is late.
        </p>
        <Finding
          value="About 22,500"
          title="U.S. electrical, plumbing and HVAC contractor locations have 20 or more workers. Many do small service work, so the real market is smaller."
          source="census"
        />
        <div className="mt-8 grid gap-8 xl:grid-cols-2">
          <Finding value="$2.2 trillion" title="a year is the current pace of U.S. construction spending." source="spending" />
          <Finding value="609,100" title="construction managers work in the U.S. Their jobs are projected to grow 9% by 2035." source="bls" />
        </div>
      </section>
    </Page>
  );
}
