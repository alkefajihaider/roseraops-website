import { SOURCES } from '@/lib/constants';

export default function Source({ id }: { id: keyof typeof SOURCES }) {
  return (
    <a href={SOURCES[id].url} target="_blank" rel="noopener noreferrer" className="source">
      {SOURCES[id].label}
    </a>
  );
}
