'use client';

import { useState } from 'react';

const WEEKS = 48;

function Slider({
  id,
  label,
  value,
  shown,
  min,
  max,
  step = 1,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  shown: string;
  min: number;
  max: number;
  step?: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4">
        <span>{label}</span>
        <output htmlFor={id} className="shrink-0 text-lg font-semibold">
          {shown}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-11 w-full accent-[#985252]"
      />
    </div>
  );
}

export default function TimeEstimate() {
  const [hours, setHours] = useState(5.5);
  const [people, setPeople] = useState(3);
  const [share, setShare] = useState(50);

  const saved = Math.round((hours * people * share * WEEKS) / 100);

  return (
    <div className="card grid gap-12 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] xl:gap-16">
      <div className="space-y-9">
        <Slider
          id="hours"
          label="Hours a week each person spends finding and chasing"
          value={hours}
          shown={`${hours}`}
          min={1}
          max={25}
          step={0.5}
          onChange={setHours}
        />
        <Slider id="people" label="Project managers and coordinators" value={people} shown={`${people}`} min={1} max={30} onChange={setPeople} />
        <Slider
          id="share"
          label="Share you think could be taken off them"
          value={share}
          shown={`${share}%`}
          min={10}
          max={90}
          step={5}
          onChange={setShare}
        />
      </div>
      <div className="flex flex-col justify-center rounded-2xl bg-blush p-7 sm:p-9" aria-live="polite">
        <p className="font-display text-6xl font-semibold text-clay">{saved.toLocaleString('en-US')}</p>
        <p className="mt-4 text-lg font-semibold">hours a year back for your team</p>
        <p className="mt-5 text-sm text-muted">
          This is your estimate, over {WEEKS} working weeks. It is not a RoseraOps result.
        </p>
      </div>
    </div>
  );
}
