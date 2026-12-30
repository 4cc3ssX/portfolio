import jobs from "@/content/experience.json";
import { range, timeline } from "@/lib/timeline";
import { Marks } from "../marks";

export function Experience() {
  const { jobs: bars, years } = timeline(jobs);
  return (
    <section
      id="experience"
      className="relative border-b border-line px-(--pad) pt-11 pb-[18px] desk:pt-[72px] desk:pb-9"
    >
      <h2 className="reveal">Where I’ve worked, to scale</h2>
      <div className="relative mt-[26px] pt-[34px] desk:mt-10">
        <div aria-hidden="true" className="years">
          {years.map(({ year, left }) => (
            <span key={year} className="mono text-sub" style={{ left }}>
              {/* No room for the year that has just begun. */}
              {parseFloat(left) < 94 && year}
            </span>
          ))}
        </div>
        <ol className="relative">
          {bars.map((job) => (
            <li key={job.company} className="job">
              <h3 className="text-[19px] leading-[1.2] tracking-[-0.02em]">
                {job.url ? (
                  <a href={job.url} className="underline decoration-1 underline-offset-4">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p className="role text-base text-sub">{job.position}</p>
              <p className="sr-only">{range(job)}</p>
              <div className="track" style={{ "--from": job.left, "--to": job.right } as object}>
                <div
                  aria-hidden="true"
                  className="bar"
                  style={{ left: job.left, width: job.width }}
                >
                  <span className={job.end ? "hatch" : "solid"} />
                  <span className="dim" />
                </div>
                <p className="mono length" data-side={parseFloat(job.left) > 15 ? "left" : "right"}>
                  {job.months} months
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Marks at={[0, 100]} />
    </section>
  );
}
