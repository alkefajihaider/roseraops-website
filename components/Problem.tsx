import { PROBLEM_ROWS } from '@/lib/constants';

export default function Problem() {
  return (
    <section id="problem" className="band">
      <div className="wrap">
        <h2 className="max-w-3xl">The chasing takes more time than the decisions</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          The information already exists, but it sits in separate systems. Someone exports it, matches it by hand
          and chases people for the rest, then does it all again next week.
        </p>

        <table className="mt-10 block w-full text-left sm:table">
          <thead className="sr-only sm:not-sr-only sm:table-header-group">
            <tr>
              <th scope="col" className="w-1/2 pb-3 pr-8 text-lg font-bold text-muted">
                Today
              </th>
              <th scope="col" className="w-1/2 pb-3 pl-6 text-lg font-bold text-action">
                With RoseraOps
              </th>
            </tr>
          </thead>
          <tbody className="block sm:table-row-group">
            {PROBLEM_ROWS.map((r) => (
              <tr key={r.today} className="block border-t border-line py-4 sm:table-row sm:py-0">
                <td className="block text-muted sm:table-cell sm:py-5 sm:pr-8 sm:align-top sm:text-lg">
                  <span aria-hidden className="block text-sm font-semibold sm:hidden">
                    Today
                  </span>
                  {r.today}
                </td>
                <td className="mt-3 block rounded-lg bg-soft p-3 font-semibold sm:mt-0 sm:table-cell sm:rounded-none sm:px-6 sm:py-5 sm:align-top sm:text-lg">
                  <span aria-hidden className="block text-sm text-action sm:hidden">
                    With RoseraOps
                  </span>
                  {r.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
