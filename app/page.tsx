import FallingPetals from '@/components/FallingPetals';
import FilesToList from '@/components/FilesToList';
import NeedsYou from '@/components/NeedsYou';
import Page from '@/components/Page';
import Source from '@/components/Source';
import { COMPANY, DEMO_URL, FIELDS, MAILTO } from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  '/',
  'RoseraOps | AI project tracking for project managers, starting with construction',
  COMPANY.pitch,
  '/og.png',
);

// Tells search engines the site's name and who is behind it.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: COMPANY.name, alternateName: 'Rosera Ops', url: 'https://roseraops.com/' },
    {
      '@type': 'Organization',
      name: COMPANY.name,
      url: 'https://roseraops.com/',
      logo: 'https://roseraops.com/apple-icon.png',
      description: COMPANY.pitch,
      email: COMPANY.email,
      founder: { '@type': 'Person', name: 'Haider Alkefaji' },
    },
  ],
};

export default function Home() {
  return (
    <Page
      href="/"
      tone="rose"
      end={
        <>
          <h2>Tell us how you track it today</h2>
          <p className="lede mt-6">
            RoseraOps is still an idea, and there is no app to sign up for yet. If you manage projects, in construction
            or any other field, we would like to hear what slows you down.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href={MAILTO} className="btn-main">
              Contact us
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="font-semibold underline decoration-rose decoration-2 underline-offset-4"
            >
              {COMPANY.email}
            </a>
          </div>
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="relative overflow-hidden">
        <FallingPetals />
        <div className="wrap relative pb-16 pt-14 sm:pb-24 sm:pt-24">
          <img
            src="/flowers/bouquet.svg"
            alt=""
            width={640}
            height={640}
            className="pointer-events-none absolute -z-10 hidden sm:block sm:-right-16 sm:-top-10 sm:w-[430px] xl:-right-6 xl:w-[500px]"
          />
          <h1 className="max-w-[11.5em] sm:max-w-[9.6em]">Know what is holding up your project, and who to call.</h1>
          <p className="mt-8 max-w-xl text-lg sm:max-w-[30rem] sm:text-xl">{COMPANY.pitch}</p>
          <p className="mt-5 max-w-xl text-lg font-semibold sm:max-w-[30rem]">
            For every project manager, starting with construction.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={DEMO_URL} className="btn-main">
              See the demo
            </a>
            <a href={MAILTO} className="btn-soft">
              Contact us
            </a>
          </div>
          <p className="mt-8 max-w-md text-muted">
            RoseraOps is at the idea stage. The demo uses made-up data, and there is no app to sign up for yet.
          </p>
          <img
            src="/flowers/bouquet.svg"
            alt=""
            width={640}
            height={640}
            className="mx-auto mb-10 mt-10 w-[300px] sm:hidden"
          />
          <div className="sm:mt-24">
            <NeedsYou />
          </div>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Every project has something to chase</h2>
        <p className="lede mb-12 mt-6">
          The items change from field to field. The work of finding what is late, and who has it, does not.
        </p>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col rounded-3xl bg-emerald p-8 text-white sm:p-10">
            <img src="/flowers/bloom-4.svg" alt="" width={104} height={104} />
            <p className="mt-8 font-semibold">Our main market</p>
            <h3 className="mt-1 text-3xl">Construction</h3>
            <p className="mt-4 text-lg">
              Materials, submittals, invoices and change orders. This is where we start, and it is the example you will
              see in the demo.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <li key={f.name} className="rounded-3xl border border-line bg-white p-7">
                <img src="/flowers/bud.svg" alt="" width={48} height={48} />
                <h3 className="mt-5">{f.name}</h3>
                <p className="mt-2 text-muted">{f.chase}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="max-w-2xl">Bring the files you already have</h2>
        <p className="lede mb-12 mt-6">
          Excel sheets, SAP exports, invoices and PDFs from the platforms you already use. Your team does not have to
          adopt a new system.
        </p>
        <FilesToList />
        <p className="mt-8 max-w-[38rem] text-muted">
          The demo can read an Excel or CSV file today, in your browser. Reading PDFs is planned.
        </p>
      </section>

      <section className="wrap band">
        <div className="max-w-2xl">
          <p className="font-display text-[4.5rem] font-semibold leading-none text-clay sm:text-[8rem]">5.5 hours</p>
          <p className="mt-8 text-xl">
            That is how long construction teams said each person loses every week looking for project information.
            RoseraOps is meant to give that time back.
          </p>
          <p className="mt-6">
            <Source id="fmi" />
          </p>
        </div>
      </section>
    </Page>
  );
}
