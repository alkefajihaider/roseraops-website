'use client';

import { useState } from 'react';
import { FLAGS } from '@/lib/constants';

export default function NeedsYou() {
  const [selected, setSelected] = useState(FLAGS[0].id);
  const [approved, setApproved] = useState<string[]>([]);

  const flag = FLAGS.find((f) => f.id === selected) ?? FLAGS[0];
  const isApproved = approved.includes(flag.id);
  const left = FLAGS.length - approved.length;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line px-5 py-3.5">
        <p className="font-display text-xl font-semibold" aria-live="polite">
          {left ? `${left} ${left === 1 ? 'item needs' : 'items need'} you` : 'Nothing needs you'}
        </p>
        <p className="text-sm text-muted">Sample job, made-up data</p>
      </div>

      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
        <ul className="border-b border-line p-2 md:border-b-0 md:border-r">
          {FLAGS.map((f) => {
            const done = approved.includes(f.id);
            return (
              <li key={f.id}>
                <button
                  type="button"
                  aria-pressed={f.id === selected}
                  onClick={() => setSelected(f.id)}
                  className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors ${
                    f.id === selected ? 'bg-blush' : 'hover:bg-ivory'
                  }`}
                >
                  <span className="block font-semibold leading-snug">{f.name}</span>
                  <span className={`block text-[15px] font-medium ${done ? 'text-emerald' : 'text-clay'}`}>
                    {done ? 'Email approved' : f.problem}
                  </span>
                  <span className="block text-sm text-muted">Needed {f.needed}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col p-5 md:min-h-[25rem]">
          <p className="text-[17px] font-semibold leading-snug">{flag.found}</p>
          <p className="mt-1.5 text-sm text-muted">Source: {flag.source}</p>
          <p className="mt-5 text-sm font-semibold">
            Drafted email to {flag.who}, {flag.supplier}
          </p>
          <p className="mb-4 mt-2 rounded-lg bg-ivory p-4 text-[15px] leading-relaxed">{flag.draft}</p>
          <button
            type="button"
            onClick={() =>
              setApproved((ids) =>
                ids.includes(flag.id) ? ids.filter((id) => id !== flag.id) : [...ids, flag.id],
              )
            }
            className={`btn mt-auto w-full ${
              isApproved ? 'border border-line bg-white hover:bg-ivory' : 'bg-emerald text-white hover:bg-forest'
            }`}
          >
            {isApproved ? 'Undo approval' : 'Approve email'}
          </button>
        </div>
      </div>
    </div>
  );
}
