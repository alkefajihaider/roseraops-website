import { STAGE } from '@/lib/constants';

export default function Founder() {
  return (
    <section id="founder" className="band bg-petal">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
        <figure>
          <h2 className="sr-only">Founder</h2>
          <blockquote className="text-2xl font-semibold leading-snug sm:text-[2.1rem]">
            <p>
              “I track materials and submittals on large projects. I’m building RoseraOps because the chasing takes
              more time than the decisions.”
            </p>
          </blockquote>
          <figcaption className="mt-6 text-lg">
            <span className="block font-bold">Haider Alkefaji, founder</span>
            Project management, with a background in electrical engineering
          </figcaption>
        </figure>

        <div>
          <h2 className="!text-2xl">Where RoseraOps is today</h2>
          <dl className="mt-4">
            {STAGE.map((s) => (
              <div key={s.label} className="grid grid-cols-[84px_minmax(0,1fr)] gap-4 border-t border-ink/25 py-4 text-lg">
                <dt className="font-bold">{s.label}</dt>
                <dd>{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
