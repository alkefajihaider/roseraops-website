import { COMPANY, NAV_LINKS } from '@/lib/constants';
import RoseMark from './RoseMark';

export default function Footer() {
  return (
    <footer className="wrap py-10">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <span className="flex items-center gap-2 text-lg font-bold">
          <RoseMark size={26} />
          RoseraOps
        </span>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-2 text-muted hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        © {new Date().getFullYear()} {COMPANY.name}. Companies, people and orders shown in the demo are made up.
        Procore is a trademark of Procore Technologies, Inc. RoseraOps is not affiliated with or endorsed by Procore.
      </p>
    </footer>
  );
}
