import { COMPANY, DEMO_URL, MAILTO } from '@/lib/constants';

export default function Contact() {
  return (
    <section id="contact" className="band bg-pine text-white">
      <div className="wrap grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 className="max-w-2xl">Try it on one job</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#D5E5DF]">
            If you install made-to-order equipment, such as electrical, mechanical or controls, we would like to hear
            how you track it today. Tell us your trade and how many jobs you are running.
          </p>
          <p className="mt-4 text-lg">
            <a href={`mailto:${COMPANY.email}`} className="font-semibold underline underline-offset-4">
              {COMPANY.email}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={MAILTO} className="btn bg-white text-pine hover:bg-petal">
            Email us about a job
          </a>
          <a href={DEMO_URL} className="btn border border-white/50 text-white hover:bg-white/10">
            See the demo
          </a>
        </div>
      </div>
    </section>
  );
}
