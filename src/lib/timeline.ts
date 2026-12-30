export interface Job {
  start: string;
  end: string | null;
}

/** "2024-07" -> months since year 0. */
const month = (value: string) => {
  const [year, m] = value.split("-").map(Number);
  return year * 12 + m - 1;
};

const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

/** Places jobs on one axis from the first start to `now`, counting whole months. */
export function timeline<T extends Job>(jobs: T[], now = new Date()) {
  const first = Math.min(...jobs.map((job) => month(job.start)));
  const last = now.getUTCFullYear() * 12 + now.getUTCMonth();
  const span = last - first + 1;

  const years: { year: number; left: string }[] = [];
  for (let year = Math.floor(first / 12) + 1; year * 12 <= last; year++) {
    years.push({ year, left: percent((year * 12 - first) / span) });
  }

  return {
    years,
    jobs: jobs.map((job) => {
      const start = month(job.start);
      const end = job.end ? month(job.end) : last;
      return {
        ...job,
        left: percent((start - first) / span),
        width: percent((end - start + 1) / span),
        right: percent((end - first + 1) / span),
        months: end - start + 1,
      };
    }),
  };
}

const name = (value: string) =>
  new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" })
    .format(new Date(`${value}-01T00:00:00Z`))
    .replace("Sept", "Sep");

/** "Jun 2026 to now", "Jul 2024 to Jun 2026", "Apr to Dec 2021" */
export function range({ start, end }: Job) {
  const [startYear, endYear] = [start.slice(0, 4), end?.slice(0, 4)];
  if (!end) return `${name(start)} ${startYear} to now`;
  return `${name(start)}${startYear === endYear ? "" : ` ${startYear}`} to ${name(end)} ${endYear}`;
}
