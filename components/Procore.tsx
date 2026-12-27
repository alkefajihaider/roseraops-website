import { DATA_FACTS, NEXT_UP } from '@/lib/constants';

export default function Procore() {
  return (
    <>
      <section id="procore" className="band bg-soft">
        <div className="wrap">
          <h2 className="max-w-3xl">Works beside Procore, not instead of it</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Keep the systems your job already runs on. RoseraOps reads what they export and does the matching and
            chasing between them.
          </p>
          <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {DATA_FACTS.map((f) => (
              <div key={f.title}>
                <dt className="text-xl font-bold">{f.title}</dt>
                <dd className="mt-1.5 max-w-lg leading-relaxed text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="next" className="band">
        <div className="wrap">
          <h2 className="max-w-3xl">One record of the job, then everything built on it</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Materials and submittals come first. Once RoseraOps knows every item on a job, the same record can check
            the rest. These are planned and not available yet.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {NEXT_UP.map((n) => (
              <li key={n.title} className="rounded-xl border-2 border-dashed border-[#B9C8C2] p-6">
                <h3 className="text-xl font-bold">{n.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
