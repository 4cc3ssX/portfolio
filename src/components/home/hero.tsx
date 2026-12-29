import jobs from "@/content/experience.json";
import site from "@/content/site.json";
import { MARK } from "../logo";
import { Tube } from "../tube";

export function Hero() {
  return (
    <section className="wrap grid items-center gap-10 pt-[52px] desk:grid-cols-[minmax(0,1fr)_minmax(0,0.94fr)]">
      <div className="flex flex-col items-start gap-7">
        <p className="gl flex min-h-[42px] items-center gap-2.5 rounded-[21px] pr-[18px] pl-[15px] text-base font-semibold">
          <span aria-hidden="true" className="size-3 rounded-full bg-ink" />
          {site.hero.eyebrow}
        </p>
        <h1 className="text-[clamp(46px,5.9vw,88px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
          {site.hero.heading}
        </h1>
        <p className="max-w-[27em] text-[21px] text-pretty">{site.hero.body}</p>
        <div className="flex flex-wrap gap-2.5">
          <a className="btn dark big" href="#projects">
            {site.hero.workLabel}
          </a>
          <a className="btn ghost big" href={site.resumeUrl}>
            {site.hero.resumeLabel}
          </a>
        </div>
      </div>
      <div className="relative">
        <svg
          data-stage="turn"
          viewBox="13 1 93 112"
          aria-hidden="true"
          className="block h-auto w-full overflow-visible"
        >
          <Tube d={MARK} width={16} rim={0.55} viewBox="13 1 93 112" />
        </svg>
        <div className="gl absolute right-0 bottom-[-13%] w-[min(330px,72%)] rounded-[32px] px-7 pt-6 pb-[26px]">
          <h2 className="text-base leading-[1.4] font-medium">Working on now</h2>
          {jobs
            .filter((job) => !job.end)
            .map((job) => (
              <div key={job.company} className="mt-3">
                <p className="text-[23px] leading-tight font-semibold tracking-[-0.02em]">
                  {job.company}
                </p>
                <p className="text-base">{job.position}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
