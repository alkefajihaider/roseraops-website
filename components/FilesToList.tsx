import { FILES } from '@/lib/constants';

/** Picture: files from different places flow into one rose, and out as a short list. */
export default function FilesToList() {
  return (
    <div className="card grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] md:gap-0">
      <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-1">
        {FILES.map((f) => (
          <li key={f.name} className="rounded-xl border border-line bg-ivory px-4 py-2.5 last:col-span-2 md:last:col-span-1">
            <span className="block text-sm text-clay">{f.type}</span>
            <span className="block font-semibold leading-tight">{f.name}</span>
          </li>
        ))}
      </ul>

      <div className="relative mx-auto h-44 w-full md:h-full md:min-h-[330px]" aria-hidden>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full md:block">
          <g fill="none" stroke="#6F9A83" strokeWidth="2.5" strokeLinecap="round">
            {[9, 29.5, 50, 70.5, 91].map((y) => (
              <path key={y} d={`M2 ${y}C26 ${y} 26 50 50 50`} vectorEffect="non-scaling-stroke" />
            ))}
            <path d="M50 50C68 50 78 50 97 50" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 rounded bg-[#6F9A83] md:hidden" />
        <img
          src="/flowers/bloom-4.svg"
          alt=""
          className="absolute left-1/2 top-1/2 w-36 -translate-x-1/2 -translate-y-1/2 md:w-44"
        />
      </div>

      <div className="rounded-2xl bg-emerald p-5 text-white">
        <p className="font-display text-2xl font-semibold leading-tight">Needs you today</p>
        <ul className="mt-3">
          {['Switchgear is 11 days late', 'Invoice bills 70 too many', 'Transfer switch not approved'].map((t) => (
            <li key={t} className="border-t border-white/30 py-2.5 leading-snug">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
