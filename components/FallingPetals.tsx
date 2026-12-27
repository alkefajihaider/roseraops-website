const PETALS = [
  { left: '6%', delay: 2, time: 19, size: 20, color: '#D8A7A7' },
  { left: '27%', delay: 11, time: 23, size: 15, color: '#EBC0BD' },
  { left: '48%', delay: 6, time: 21, size: 17, color: '#D8A7A7' },
  { left: '69%', delay: 15, time: 25, size: 14, color: '#B86F6F' },
  { left: '88%', delay: 8, time: 20, size: 19, color: '#EBC0BD' },
];

/** Slow falling petals. Hidden when the visitor prefers reduced motion. */
export default function FallingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden" aria-hidden>
      {PETALS.map((p) => (
        <svg
          key={p.left}
          viewBox="0 0 22 22"
          width={p.size}
          className="absolute -top-8"
          style={{ left: p.left, animation: `fall ${p.time}s linear -${p.delay}s infinite` }}
        >
          <path d="M11 1C5 5 2 9 2 14a9 8 0 0 0 18 0c0-5-3-9-9-13Z" fill={p.color} opacity="0.75" />
        </svg>
      ))}
    </div>
  );
}
