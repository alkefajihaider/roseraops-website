import { AI_HANDLES, SAMPLE_JOB, STEPS, YOU_DECIDE } from '@/lib/constants';

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold">{title}</h3>
      <ul className="mt-3">
        {items.map((i) => (
          <li key={i} className="border-t border-line py-3 text-lg">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HowItWorks() {
  const flagged = SAMPLE_JOB.filter((m) => m.flag).length;

  return (
    <>
      <section id="how" className="band bg-blush">
        <div className="wrap">
          <h2 className="max-w-3xl">
            {SAMPLE_JOB.length} materials checked. {flagged} need a person.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            This is the made-up job from the demo. The project manager sees the {flagged} problems first, sorted by
            when each item is needed on site.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
            {SAMPLE_JOB.map((m) => (
              <li
                key={m.name}
                className={`min-h-[76px] rounded-lg px-3 py-2.5 leading-snug ${
                  m.flag ? 'bg-rose text-white' : 'bg-white text-muted'
                }`}
              >
                <span className={`block ${m.flag ? 'font-semibold' : ''}`}>{m.name}</span>
                <span className="mt-0.5 block text-sm">{m.flag ?? 'On track'}</span>
              </li>
            ))}
          </ul>

          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden className="block text-3xl font-bold text-rose">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="max-w-3xl">AI does the routine. You make the calls.</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <List title="AI handles" items={AI_HANDLES} />
            <List title="You decide" items={YOU_DECIDE} />
          </div>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
            It also learns your exceptions. Items made in your own shop never have a purchase order, so once you say
            so, RoseraOps stops flagging them.
          </p>
        </div>
      </section>
    </>
  );
}
