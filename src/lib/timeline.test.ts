import { expect, test } from "bun:test";
import jobs from "@/content/experience.json";
import { range, timeline } from "./timeline";

test("places jobs and years on the axis", () => {
  const { jobs: bars, years } = timeline(jobs, new Date("2026-12-29"));
  const raven = bars.find((job) => job.company === "Raven");
  expect(raven).toMatchObject({ left: "56.52%", width: "34.78%", months: 24 });
  expect(bars[0]).toMatchObject({ left: "89.86%", width: "10.14%" });
  expect(years[0]).toEqual({ year: 2022, left: "13.04%" });
  expect(years).toHaveLength(5);
});

test("formats ranges", () => {
  expect(jobs.map(range)).toEqual([
    "Jun 2026 to now",
    "Mar 2026 to now",
    "Jul 2024 to Jun 2026",
    "Aug 2022 to Jul 2024",
    "Jul to Aug 2022",
    "Jan to Jun 2022",
    "Apr to Dec 2021",
  ]);
});
