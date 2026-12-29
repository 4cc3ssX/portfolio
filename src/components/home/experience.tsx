import jobs from "@/content/experience.json";
import { range, timeline } from "@/lib/timeline";
import { Tube } from "../tube";

export function Experience() {
  const { jobs: bars, years } = timeline(jobs);
  return (
    <section id="experience" className="sec">
      <svg
        className="rib rib-experience"
        data-stage="grow"
        width="1440"
        height="4260"
        viewBox="0 0 1440 4260"
        aria-hidden="true"
      >
        <Tube
          d="M2400 40H1240A170 170 0 0 0 1070 210V3891A170 170 0 0 0 1240 4061H2400"
          width={89.6}
          rim={0.55}
        />
      </svg>
      <div className="wrap relative">
        <h2 className="h2">Where I’ve worked</h2>
        <div className="gl card reveal mt-10 rounded-[40px] desk:pt-[26px] desk:pb-7">
          <ol>
            {bars.map((job) => (
              <li key={job.company} className="job">
                <div className="leading-[1.3]">
                  <h3 className="text-[19px] font-semibold">
                    {job.url ? (
                      <a href={job.url} className="underline decoration-1 underline-offset-4">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <p className="text-base">{job.position}</p>
                </div>
                <div className="bar" aria-hidden="true">
                  <span data-now={!job.end} style={{ left: job.left, width: job.width }} />
                </div>
                <p className="text-right text-base tabular-nums">{range(job)}</p>
              </li>
            ))}
          </ol>
          <div
            aria-hidden="true"
            className="hidden grid-cols-[260px_minmax(0,1fr)_180px] gap-6 pt-3 text-[15px] desk:grid"
          >
            <div className="relative col-start-2 h-6">
              {years.map(({ year, left }) => (
                <span key={year} className="absolute -translate-x-1/2" style={{ left }}>
                  {year}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
