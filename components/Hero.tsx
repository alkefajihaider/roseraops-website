import { DEMO_URL, MAILTO } from '@/lib/constants';
import NeedsYou from './NeedsYou';

export default function Hero() {
  return (
    <section className="bg-pine text-white">
      <div className="wrap grid items-center gap-10 py-12 sm:py-16 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] xl:gap-14 xl:py-20">
        <div>
          <h1 className="text-[2.5rem] leading-[1.04] sm:text-6xl">
            Know what is holding up your job, and who to call.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#D5E5DF] sm:text-xl">
            RoseraOps checks every material and submittal, writes the follow-ups and flags only what needs you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={DEMO_URL} className="btn bg-white text-pine hover:bg-petal">
              See the demo
            </a>
            <a href={MAILTO} className="btn border border-white/50 text-white hover:bg-white/10">
              Try it on one job
            </a>
          </div>
          <p className="mt-6 max-w-lg text-[#D5E5DF]">
            RoseraOps is at the idea stage. The demo is clickable, and we are looking for the first contractors to
            try it.
          </p>
        </div>
        <NeedsYou />
      </div>
    </section>
  );
}
